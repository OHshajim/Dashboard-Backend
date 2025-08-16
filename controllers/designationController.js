const {
    createDesignation,
    getAllDesignations,
    updateDesignation,
    deleteDesignation,
} = require("../models/designationModel");

// @desc Add new designation
exports.addDesignation = (req, res) => {
    const { designation_name, dm_status } = req.body;

    // Validation
    if (!designation_name) {
        return res
            .status(400)
            .json({ message: "Designation name is required" });
    }

    createDesignation({ designation_name, dm_status }, (err, result) => {
        if (err)
            return res.status(500).json({ message: "Database error", err });

        res.status(201).json({
            message: "Designation created successfully",
            id: result.insertId,
        });
    });
};

// @desc Get all designations
exports.getAllDesignations = (req, res) => {

    getAllDesignations(req.query, (err, rows) => {
        if (err)
            return res.status(500).json({ message: "Database error", err });
        res.status(200).json(rows);
    });
};

// @desc Update designation
exports.updateDesignation = (req, res) => {
    const { id } = req.params;
    const data = req.body;
    
    // Validation
    if (!id) {
        return res
            .status(400)
            .json({ message: "Designation id is not found" });
    }

    updateDesignation(id, data, (err, result) => {
        if (err)return res.status(500).json({ message: "Database error", err });
        
        if (result.affectedRows === 0) {
            return res
                .status(404)
                .json({ message: "Designation not found or no changes" });
        }

        res.json({ message: "Designation updated successfully" });
    });
};

// @desc Delete designation
exports.deleteDesignation = (req, res) => {
    const { id } = req.params;

    deleteDesignation(id, (err, result) => {
        if (err)
            return res.status(500).json({ message: "Database error", err });

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Designation not found" });
        }

        res.json({ message: "Designation deleted successfully" });
    });
};
