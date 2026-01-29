const Vacancy = require('../models/Vacancy');

// @desc    Get all vacancies (public)
// @route   GET /api/vacancies
// @access  Public
exports.getAllVacancies = async (req, res) => {
  try {
    const { keyword, location, type, role, isActive } = req.query;

    // Build query
    let query = {};

    // Only show active vacancies for public access
    if (isActive !== 'false') {
      query.isActive = true;
    }

    if (keyword) {
      query.$text = { $search: keyword };
    }

    if (location && location !== 'All Vacancy Locations') {
      query.location = new RegExp(location, 'i');
    }

    if (type && type !== 'All Vacancy Types') {
      query.type = type;
    }

    if (role && role !== 'All Vacancy Roles') {
      query.role = new RegExp(role, 'i');
    }

    const vacancies = await Vacancy.find(query)
      .sort({ createdAt: -1 })
      .select('-createdBy');

    res.status(200).json({
      success: true,
      count: vacancies.length,
      data: vacancies
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching vacancies',
      error: error.message
    });
  }
};

// @desc    Get single vacancy
// @route   GET /api/vacancies/:id
// @access  Public
exports.getVacancy = async (req, res) => {
  try {
    const vacancy = await Vacancy.findById(req.params.id);

    if (!vacancy) {
      return res.status(404).json({
        success: false,
        message: 'Vacancy not found'
      });
    }

    res.status(200).json({
      success: true,
      data: vacancy
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching vacancy',
      error: error.message
    });
  }
};

// @desc    Create new vacancy
// @route   POST /api/vacancies
// @access  Private/Admin
exports.createVacancy = async (req, res) => {
  try {
    const vacancyData = {
      ...req.body,
      createdBy: req.user._id
    };

    const vacancy = await Vacancy.create(vacancyData);

    res.status(201).json({
      success: true,
      message: 'Vacancy created successfully',
      data: vacancy
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating vacancy',
      error: error.message
    });
  }
};

// @desc    Update vacancy
// @route   PUT /api/vacancies/:id
// @access  Private/Admin
exports.updateVacancy = async (req, res) => {
  try {
    const vacancy = await Vacancy.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!vacancy) {
      return res.status(404).json({
        success: false,
        message: 'Vacancy not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Vacancy updated successfully',
      data: vacancy
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating vacancy',
      error: error.message
    });
  }
};

// @desc    Delete vacancy
// @route   DELETE /api/vacancies/:id
// @access  Private/Admin
exports.deleteVacancy = async (req, res) => {
  try {
    const vacancy = await Vacancy.findByIdAndDelete(req.params.id);

    if (!vacancy) {
      return res.status(404).json({
        success: false,
        message: 'Vacancy not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Vacancy deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting vacancy',
      error: error.message
    });
  }
};

// @desc    Toggle vacancy active status
// @route   PATCH /api/vacancies/:id/toggle
// @access  Private/Admin
exports.toggleVacancyStatus = async (req, res) => {
  try {
    const vacancy = await Vacancy.findById(req.params.id);

    if (!vacancy) {
      return res.status(404).json({
        success: false,
        message: 'Vacancy not found'
      });
    }

    vacancy.isActive = !vacancy.isActive;
    await vacancy.save();

    res.status(200).json({
      success: true,
      message: `Vacancy ${vacancy.isActive ? 'activated' : 'deactivated'} successfully`,
      data: vacancy
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error toggling vacancy status',
      error: error.message
    });
  }
};
