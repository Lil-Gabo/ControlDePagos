const { validationResult } = require('express-validator');
const { errorResponse } = require('../utils/response.util');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(err => ({
      field: err.path,
      message: err.msg
    }));
    
    return errorResponse(res, 'Errores de validación', 400, formattedErrors);
  }
  
  next();
};

module.exports = validate;