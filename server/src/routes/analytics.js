const express = require('express');
const { Sequelize } = require('sequelize');
const Complaint = require('../models/Complaint');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

// All analytics routes require admin authentication
router.use(authenticate, requireRole('admin'));

// GET /api/analytics/categories - Count complaints by category
router.get('/categories', async (req, res, next) => {
  try {
    const data = await Complaint.findAll({
      attributes: [
        'category',
        [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
      ],
      group: ['category'],
      order: [[Sequelize.fn('COUNT', Sequelize.col('id')), 'DESC']],
      raw: true
    });
    
    // Format the response to match the original structure
    const formattedData = data.map(item => ({
      category: item.category,
      count: parseInt(item.count)
    }));
    
    res.json({
      message: 'Analytics data retrieved successfully',
      data: formattedData
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/analytics/status - Resolved vs unresolved complaints
router.get('/status', async (req, res, next) => {
  try {
    const data = await Complaint.findAll({
      attributes: [
        [
          Sequelize.literal(`CASE 
            WHEN status = 'Resolved' THEN 'Resolved' 
            ELSE 'Unresolved' 
          END`),
          'status'
        ],
        [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
      ],
      group: [Sequelize.literal(`CASE 
        WHEN status = 'Resolved' THEN 'Resolved' 
        ELSE 'Unresolved' 
      END`)],
      order: [[Sequelize.fn('COUNT', Sequelize.col('id')), 'DESC']],
      raw: true
    });
    
    // Format the response
    const formattedData = data.map(item => ({
      status: item.status,
      count: parseInt(item.count)
    }));
    
    res.json({
      message: 'Status analytics retrieved successfully',
      data: formattedData
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/analytics/priority - Count complaints by priority
router.get('/priority', async (req, res, next) => {
  try {
    const data = await Complaint.findAll({
      attributes: [
        'priority',
        [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
      ],
      group: ['priority'],
      order: [
        [Sequelize.literal(`FIELD(priority, 'High', 'Medium', 'Low')`), 'ASC']
      ],
      raw: true
    });
    
    // Format the response
    const formattedData = data.map(item => ({
      priority: item.priority,
      count: parseInt(item.count)
    }));
    
    res.json({
      message: 'Priority analytics retrieved successfully',
      data: formattedData
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
