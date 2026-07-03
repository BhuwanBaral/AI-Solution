import Inquiry from '../models/Inquiry.js';
import { generateReferenceNumber } from '../utils/helpers.js';
import { sendEmail, emailTemplates } from '../services/email.js';

export const createInquiry = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    const referenceNumber = await generateReferenceNumber();

    const inquiry = await Inquiry.create({
      referenceNumber, name, email, phone, subject, message,
      ipAddress: req.ip, captchaSession: req.body.captchaSession
    });

    await sendEmail({ to: email, ...emailTemplates.contactConfirmation(name, referenceNumber) });

    res.status(201).json({ success: true, data: inquiry, message: 'Inquiry submitted successfully' });
  } catch (error) {
    next(error);
  }
};

export const getInquiries = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', status = '', sortBy = 'createdAt', order = 'desc' } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
        { referenceNumber: { $regex: search, $options: 'i' } }
      ];
    }
    if (status) query.status = status;

    const total = await Inquiry.countDocuments(query);
    const inquiries = await Inquiry.find(query)
      .sort({ [sortBy]: order === 'asc' ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: inquiries,
      pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) }
    });
  } catch (error) {
    next(error);
  }
};

export const getInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });

    if (inquiry.status === 'unread') {
      inquiry.status = 'read';
      await inquiry.save();
    }

    res.json({ success: true, data: inquiry });
  } catch (error) {
    next(error);
  }
};

export const replyToInquiry = async (req, res, next) => {
  try {
    const { reply } = req.body;
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });

    inquiry.adminReply = reply;
    inquiry.status = 'replied';
    inquiry.repliedAt = new Date();
    inquiry.repliedBy = req.user._id;
    await inquiry.save();

    await sendEmail({ to: inquiry.email, ...emailTemplates.inquiryReply(inquiry.name, inquiry.subject, reply) });

    res.json({ success: true, data: inquiry, message: 'Reply sent successfully' });
  } catch (error) {
    next(error);
  }
};

export const updateInquiryStatus = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });
    res.json({ success: true, data: inquiry });
  } catch (error) {
    next(error);
  }
};

export const deleteInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });
    res.json({ success: true, message: 'Inquiry deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const bulkDeleteInquiries = async (req, res, next) => {
  try {
    const { ids } = req.body;
    await Inquiry.deleteMany({ _id: { $in: ids } });
    res.json({ success: true, message: `${ids.length} inquiries deleted successfully` });
  } catch (error) {
    next(error);
  }
};

export const exportInquiries = async (req, res, next) => {
  try {
    const { status = '' } = req.query;
    const query = status ? { status } : {};
    const inquiries = await Inquiry.find(query).sort({ createdAt: -1 });

    const csv = [
      'Reference,Name,Email,Phone,Subject,Message,Status,Created',
      ...inquiries.map(i =>
        `"${i.referenceNumber}","${i.name}","${i.email}","${i.phone || ''}","${i.subject}","${i.message.replace(/"/g, '""')}","${i.status}","${i.createdAt.toISOString()}"`
      )
    ].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=inquiries.csv');
    res.send(csv);
  } catch (error) {
    next(error);
  }
};
