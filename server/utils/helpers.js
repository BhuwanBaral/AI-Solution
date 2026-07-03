import { v4 as uuidv4 } from 'uuid';
import Inquiry from '../models/Inquiry.js';

export const generateReferenceNumber = async () => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const count = await Inquiry.countDocuments();
  const num = (count + 1).toString().padStart(4, '0');
  return `AIQ-${year}${month}-${num}`;
};

export const paginate = (query, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  return query.skip(skip).limit(limit);
};

export const buildFilter = (query, allowedFields) => {
  const filter = {};
  for (const field of allowedFields) {
    if (query[field] !== undefined && query[field] !== '') {
      filter[field] = query[field];
    }
  }
  return filter;
};

export const buildSearch = (query, searchFields) => {
  if (!query.search) return {};
  return {
    $or: searchFields.map(field => ({
      [field]: { $regex: query.search, $options: 'i' }
    }))
  };
};

export const buildSort = (sortBy = 'createdAt', order = 'desc') => {
  const sort = {};
  sort[sortBy] = order === 'asc' ? 1 : -1;
  return sort;
};
