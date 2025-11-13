const Joi = require('joi');

exports.telemetryValidator = (req, res, next) => {
  const schema = Joi.object({
    cellId: Joi.string().required(),
    packId: Joi.string().optional(),
    voltage: Joi.number().required(),
    temperature: Joi.number().required(),
    chargeCycles: Joi.number().integer().min(0).optional(),
    timestamp: Joi.date().optional()
  });
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  next();
};
