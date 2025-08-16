const {
    getAllStates,
    getStateById,
    addState,
    updateState,
    deleteState,
} = require("../models/stateModel");

// GET all states
const fetchStates = (req, res) => {
    getAllStates(req.query, (err, rows) => {
        if (err) return res.status(500).json({ message: "DB Error", err });
        res.json(rows);
    });
};

// POST create new state
const createState = (req, res) => {
    const data = req.body;

    if (!data.state_name || !data.state_added_by) {
        return res.status(400).json({ message: "State name or User ID is required" });
    }

    addState(data, (err, result) => {
        if (err) return res.status(500).json({ message: "Insert error", err });
        res.status(201).json({ message: "State added", id: result.insertId });
    });
};

// PUT update state
const modifyState = (req, res) => {
    getStateById(req.params.id, (err, row) => {
        if (err) return res.status(500).json({ message: "DB Error", err });
        if (!row) return res.status(404).json({ message: "State not found" });

        updateState(req.params.id, req.body, (err) => {
            if (err)
                return res.status(500).json({ message: "Update error", err });
            res.json({ message: "State updated" });
        });
    });
};

// DELETE remove state
const removeState = (req, res) => {
    deleteState(req.params.id, (err, result) => {
        if (err) return res.status(500).json({ message: "Delete error", err });
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "State not found" });
        }
        res.json({ message: "State deleted" });
    });
};

module.exports = {
    fetchStates,
    createState,
    modifyState,
    removeState,
};
