import Quotation from '../models/Quotation.js';
import { sendEmail, emailTemplates } from '../services/email.js';

export const createQuotation = async (req, res, next) => {
  try {
    const { name, email, phone, company, solutionTitle, requirements, companySize, timeline } = req.body;

    const count = await Quotation.countDocuments();
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const referenceNumber = `QUO-${year}${month}-${(count + 1).toString().padStart(4, '0')}`;

    const quotation = await Quotation.create({
      referenceNumber, name, email, phone, company, solutionTitle, requirements, companySize, timeline,
      ipAddress: req.ip
    });

    await sendEmail({ to: email, ...emailTemplates.quotationConfirmation(name, referenceNumber, solutionTitle) });

    res.status(201).json({ success: true, data: quotation, message: 'Quotation request submitted successfully' });
  } catch (error) { next(error); }
};

export const getQuotations = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', status = '', sortBy = 'createdAt', order = 'desc' } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { solutionTitle: { $regex: search, $options: 'i' } },
        { referenceNumber: { $regex: search, $options: 'i' } }
      ];
    }
    if (status) query.status = status;

    const total = await Quotation.countDocuments(query);
    const quotations = await Quotation.find(query)
      .sort({ [sortBy]: order === 'asc' ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: quotations,
      pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) }
    });
  } catch (error) { next(error); }
};

export const getQuotation = async (req, res, next) => {
  try {
    const quotation = await Quotation.findById(req.params.id);
    if (!quotation) return res.status(404).json({ success: false, message: 'Quotation not found' });

    if (quotation.status === 'unread') {
      quotation.status = 'read';
      await quotation.save();
    }

    res.json({ success: true, data: quotation });
  } catch (error) { next(error); }
};

export const replyToQuotation = async (req, res, next) => {
  try {
    const { reply } = req.body;
    const quotation = await Quotation.findById(req.params.id);
    if (!quotation) return res.status(404).json({ success: false, message: 'Quotation not found' });

    quotation.adminReply = reply;
    quotation.status = 'replied';
    quotation.repliedAt = new Date();
    quotation.repliedBy = req.user._id;
    await quotation.save();

    await sendEmail({ to: quotation.email, ...emailTemplates.quotationReply(quotation.name, quotation.solutionTitle, reply) });

    res.json({ success: true, data: quotation, message: 'Reply sent successfully' });
  } catch (error) { next(error); }
};

export const updateQuotationStatus = async (req, res, next) => {
  try {
    const quotation = await Quotation.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!quotation) return res.status(404).json({ success: false, message: 'Quotation not found' });
    res.json({ success: true, data: quotation });
  } catch (error) { next(error); }
};

export const deleteQuotation = async (req, res, next) => {
  try {
    const quotation = await Quotation.findByIdAndDelete(req.params.id);
    if (!quotation) return res.status(404).json({ success: false, message: 'Quotation not found' });
    res.json({ success: true, message: 'Quotation deleted successfully' });
  } catch (error) { next(error); }
};

export const bulkDeleteQuotations = async (req, res, next) => {
  try {
    const { ids } = req.body;
    await Quotation.deleteMany({ _id: { $in: ids } });
    res.json({ success: true, message: `${ids.length} quotations deleted successfully` });
  } catch (error) { next(error); }
};
