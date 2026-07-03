import ActivityLog from '../models/ActivityLog.js';

export const logActivity = (action, entity) => {
  return async (req, res, next) => {
    const originalJson = res.json.bind(res);
    res.json = function (data) {
      if (data.success && req.user) {
        ActivityLog.create({
          user: req.user._id,
          action,
          entity,
          entityId: req.params.id || data.data?._id,
          details: `${action} on ${entity}`,
          ipAddress: req.ip,
          userAgent: req.get('User-Agent')
        }).catch(console.error);
      }
      return originalJson(data);
    };
    next();
  };
};
