// backend/server.js
// Express Server for Glory Simon Interiors Project Workflow Tracker

const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static assets
app.use(express.static(path.join(__dirname, '../frontend')));

// IN-MEMORY DATA STORE
const STAGES = [
    'ENQUIRY',
    'QUOTATION',
    'DESIGN',
    'MATERIAL_SELECTION',
    'EXECUTION',
    'HANDOVER'
];

let clients = [
    { client_id: 1, name: 'Aarav Mehta', email: 'aarav@example.com', phone: '9876543210', client_type: 'Homeowner' },
    { client_id: 2, name: 'Brew & Bite Corp', email: 'info@brewandbite.com', phone: '9123456789', client_type: 'Commercial' },
    { client_id: 3, name: 'Priya Sharma', email: 'priya@example.com', phone: '9812345678', client_type: 'Homeowner' },
    { client_id: 4, name: 'Rajesh Kumar', email: 'rajesh@example.com', phone: '9823456789', client_type: 'Homeowner' },
    { client_id: 5, name: 'Neeta Patel', email: 'neeta@example.com', phone: '9834567890', client_type: 'Commercial' },
    { client_id: 6, name: 'Amit Verma', email: 'amit@example.com', phone: '9845678901', client_type: 'Homeowner' }
];

let projects = [
    {
        project_id: 1,
        client_id: 1,
        title: 'Penthouse Redesign',
        current_stage: 'QUOTATION',
        priority: 'HIGH',
        assigned_owner: 'Ananya Roy (Lead Designer)',
        deadline: '2026-07-15',
        estimated_budget: 2075000.00,
        is_paid: false,
        site_visit_date: '2026-06-05',
        site_visit_notes: 'Site measurements complete. Plaster damage noticed on north wall.',
        design_notes: '',
        quotation_date: '2026-06-12',
        quotation_notes: 'Initial quotation shared with client. Awaiting review.',
        materials_selected: '',
        materials_notes: '',
        execution_start_date: '',
        execution_notes: '',
        handover_date: '',
        handover_notes: '',
        created_at: new Date('2026-06-01').toISOString()
    },
    {
        project_id: 2,
        client_id: 2,
        title: 'Cafe Fit-out',
        current_stage: 'EXECUTION',
        priority: 'CRITICAL',
        assigned_owner: 'Vikram Malhotra (Project Manager)',
        deadline: '2026-06-10', // Overdue relative to current system date (2026-06-18), triggers CRITICAL DELAY
        estimated_budget: 5644000.00,
        is_paid: true,
        site_visit_date: '2026-05-18',
        site_visit_notes: 'Plumbing line locations mapped. Access path verified.',
        design_notes: 'Mood boards approved. Concept layout drawings finalized.',
        quotation_date: '2026-05-22',
        quotation_notes: 'Quotation approved by client board.',
        materials_selected: 'Granite slabs, Matte black plumbing fixtures, Teak wood veneer',
        materials_notes: 'Materials procured and delivered to site.',
        execution_start_date: '2026-06-05',
        execution_notes: 'Civil work started. Demolition of old counters completed.',
        handover_date: '',
        handover_notes: '',
        created_at: new Date('2026-05-15').toISOString()
    },
    {
        project_id: 3,
        client_id: 3,
        title: 'Kitchen Makeover',
        current_stage: 'ENQUIRY',
        priority: 'MEDIUM',
        assigned_owner: 'Rahul Sen (Junior Designer)',
        deadline: '2026-06-23', // 5 days from current date (2026-06-18), early stage, triggers APPROACHING RISK
        estimated_budget: 7055000.00,
        is_paid: false,
        site_visit_date: '',
        site_visit_notes: '',
        design_notes: '',
        quotation_date: '',
        quotation_notes: '',
        materials_selected: '',
        materials_notes: '',
        execution_start_date: '',
        execution_notes: '',
        handover_date: '',
        handover_notes: '',
        created_at: new Date('2026-06-17').toISOString()
    },
    {
        project_id: 4,
        client_id: 4,
        title: 'Villa Living Room Design',
        current_stage: 'DESIGN',
        priority: 'MEDIUM',
        assigned_owner: 'Ananya Roy (Lead Designer)',
        deadline: '2026-07-20',
        estimated_budget: 1200000.00,
        is_paid: true,
        site_visit_date: '2026-06-10',
        site_visit_notes: 'Layout measured. Fireplace position approved.',
        design_notes: 'Concept presentation done. Layout plans and ceiling details approved by client.',
        quotation_date: '2026-06-15',
        quotation_notes: 'Design-only fee quotation signed and paid.',
        materials_selected: '',
        materials_notes: '',
        execution_start_date: '',
        execution_notes: '',
        handover_date: '',
        handover_notes: '',
        created_at: new Date('2026-06-08').toISOString()
    },
    {
        project_id: 5,
        client_id: 5,
        title: 'Residential Bedroom Renovation',
        current_stage: 'MATERIAL_SELECTION',
        priority: 'LOW',
        assigned_owner: 'Rahul Sen (Junior Designer)',
        deadline: '2026-07-30',
        estimated_budget: 850000.00,
        is_paid: false,
        site_visit_date: '2026-06-12',
        site_visit_notes: 'Room dimensions verified.',
        design_notes: 'Basic layouts and color board approved.',
        quotation_date: '2026-06-17',
        quotation_notes: 'Revised quotation shared.',
        materials_selected: 'Oak hardwood floors, Italian statuario marble, Custom teak veneer panels',
        materials_notes: 'Hardwood and veneer samples selected. Awaiting marble slab inspection from vendor.',
        execution_start_date: '',
        execution_notes: '',
        handover_date: '',
        handover_notes: '',
        created_at: new Date('2026-06-10').toISOString()
    },
    {
        project_id: 6,
        client_id: 6,
        title: 'Corporate Office Reception',
        current_stage: 'HANDOVER',
        priority: 'HIGH',
        assigned_owner: 'Vikram Malhotra (Project Manager)',
        deadline: '2026-06-18',
        estimated_budget: 3400000.00,
        is_paid: true,
        site_visit_date: '2026-05-10',
        site_visit_notes: 'Lobby space measurement complete. Structural columns verified.',
        design_notes: 'Office brand identity matched in the design mockup.',
        quotation_date: '2026-05-14',
        quotation_notes: 'Full corporate design-build quotation approved.',
        materials_selected: 'Acoustic wall panels, tempered glass partitions, marble reception counter',
        materials_notes: 'All premium materials sourced and certified.',
        execution_start_date: '2026-05-20',
        execution_notes: 'Drywalls and glass partitions installed. Lighting grid active.',
        handover_date: '2026-06-18',
        handover_notes: 'Client walkthrough completed with zero snags. Final sign-off certificate signed.',
        created_at: new Date('2026-05-08').toISOString()
    }
];

let room_details = [
    { room_id: 1, project_id: 1, room_type: 'Living Room & Balcony', dimensions: '24ft x 18ft x 11ft', design_concept_url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6' },
    { room_id: 2, project_id: 2, room_type: 'Main Dining & Coffee Bar', dimensions: '45ft x 30ft x 12ft', design_concept_url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24' },
    { room_id: 3, project_id: 3, room_type: 'Kitchen & Pantry', dimensions: '12ft x 10ft x 9.5ft', design_concept_url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f' },
    { room_id: 4, project_id: 4, room_type: 'Lounge Area', dimensions: '20ft x 16ft x 10ft', design_concept_url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6' },
    { room_id: 5, project_id: 5, room_type: 'Master Bedroom', dimensions: '16ft x 14ft x 9.5ft', design_concept_url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0' },
    { room_id: 6, project_id: 6, room_type: 'Lobby & Reception', dimensions: '30ft x 20ft x 14ft', design_concept_url: 'https://images.unsplash.com/photo-1497366216548-37526070297c' }
];

let workflow_history = [
    // Project 1 History
    { history_id: 1, project_id: 1, from_stage: null, to_stage: 'ENQUIRY', changed_by: 'System', remarks: 'Initial client inquiry received.', transition_timestamp: new Date('2026-06-01T10:00:00Z').toISOString() },
    { history_id: 3, project_id: 1, from_stage: 'ENQUIRY', to_stage: 'QUOTATION', changed_by: 'Ananya Roy', remarks: 'Quotation prepared and sent to client.', transition_timestamp: new Date('2026-06-10T09:15:00Z').toISOString() },
    
    // Project 2 History
    { history_id: 4, project_id: 2, from_stage: null, to_stage: 'ENQUIRY', changed_by: 'System', remarks: 'Inquiry registered.', transition_timestamp: new Date('2026-05-15T09:00:00Z').toISOString() },
    { history_id: 6, project_id: 2, from_stage: 'ENQUIRY', to_stage: 'QUOTATION', changed_by: 'Vikram Malhotra', remarks: 'Quotation approved by board.', transition_timestamp: new Date('2026-05-22T16:00:00Z').toISOString() },
    { history_id: 7, project_id: 2, from_stage: 'QUOTATION', to_stage: 'DESIGN', changed_by: 'Ananya Roy', remarks: 'CAD Layouts approved.', transition_timestamp: new Date('2026-05-27T10:00:00Z').toISOString() },
    { history_id: 8, project_id: 2, from_stage: 'DESIGN', to_stage: 'MATERIAL_SELECTION', changed_by: 'Ananya Roy', remarks: 'Slab and paint selections approved.', transition_timestamp: new Date('2026-06-01T15:30:00Z').toISOString() },
    { history_id: 9, project_id: 2, from_stage: 'MATERIAL_SELECTION', to_stage: 'EXECUTION', changed_by: 'Vikram Malhotra', remarks: 'Civil execution underway.', transition_timestamp: new Date('2026-06-05T08:00:00Z').toISOString() },

    // Project 3 History
    { history_id: 10, project_id: 3, from_stage: null, to_stage: 'ENQUIRY', changed_by: 'System', remarks: 'Enquiry form submitted online.', transition_timestamp: new Date('2026-06-17T17:00:00Z').toISOString() },

    // Project 4 History
    { history_id: 11, project_id: 4, from_stage: null, to_stage: 'ENQUIRY', changed_by: 'System', remarks: 'Web enquiry registered.', transition_timestamp: new Date('2026-06-08T11:00:00Z').toISOString() },
    { history_id: 12, project_id: 4, from_stage: 'ENQUIRY', to_stage: 'QUOTATION', changed_by: 'Ananya Roy', remarks: 'Quotation signed and paid.', transition_timestamp: new Date('2026-06-12T14:00:00Z').toISOString() },
    { history_id: 13, project_id: 4, from_stage: 'QUOTATION', to_stage: 'DESIGN', changed_by: 'Ananya Roy', remarks: 'Transitioned to Design stage to prepare presentation.', transition_timestamp: new Date('2026-06-15T10:30:00Z').toISOString() },

    // Project 5 History
    { history_id: 14, project_id: 5, from_stage: null, to_stage: 'ENQUIRY', changed_by: 'System', remarks: 'Inquiry registered.', transition_timestamp: new Date('2026-06-10T12:00:00Z').toISOString() },
    { history_id: 15, project_id: 5, from_stage: 'ENQUIRY', to_stage: 'QUOTATION', changed_by: 'Rahul Sen', remarks: 'Quotation prepared and shared.', transition_timestamp: new Date('2026-06-14T10:00:00Z').toISOString() },
    { history_id: 16, project_id: 5, from_stage: 'QUOTATION', to_stage: 'DESIGN', changed_by: 'Rahul Sen', remarks: 'Layout and style ideas approved.', transition_timestamp: new Date('2026-06-16T15:00:00Z').toISOString() },
    { history_id: 17, project_id: 5, from_stage: 'DESIGN', to_stage: 'MATERIAL_SELECTION', changed_by: 'Rahul Sen', remarks: 'Transitioned to Material Selection for sampling.', transition_timestamp: new Date('2026-06-18T10:00:00Z').toISOString() },

    // Project 6 History
    { history_id: 18, project_id: 6, from_stage: null, to_stage: 'ENQUIRY', changed_by: 'System', remarks: 'Corporate inquiry registered.', transition_timestamp: new Date('2026-05-08T09:00:00Z').toISOString() },
    { history_id: 19, project_id: 6, from_stage: 'ENQUIRY', to_stage: 'QUOTATION', changed_by: 'Vikram Malhotra', remarks: 'Design-build proposal accepted.', transition_timestamp: new Date('2026-05-12T11:00:00Z').toISOString() },
    { history_id: 20, project_id: 6, from_stage: 'QUOTATION', to_stage: 'DESIGN', changed_by: 'Ananya Roy', remarks: 'Lobby brand concept approved.', transition_timestamp: new Date('2026-05-15T16:00:00Z').toISOString() },
    { history_id: 21, project_id: 6, from_stage: 'DESIGN', to_stage: 'MATERIAL_SELECTION', changed_by: 'Ananya Roy', remarks: 'Material boards signed off.', transition_timestamp: new Date('2026-05-18T10:00:00Z').toISOString() },
    { history_id: 22, project_id: 6, from_stage: 'MATERIAL_SELECTION', to_stage: 'EXECUTION', changed_by: 'Vikram Malhotra', remarks: 'Lobby fit-out construction starts.', transition_timestamp: new Date('2026-05-20T08:00:00Z').toISOString() },
    { history_id: 23, project_id: 6, from_stage: 'EXECUTION', to_stage: 'HANDOVER', changed_by: 'Vikram Malhotra', remarks: 'Lobby fit-out handover completed.', transition_timestamp: new Date('2026-06-18T15:00:00Z').toISOString() }
];

// Helper: Calculate Alert Status based on Current Time (June 18, 2026)
function getAnalyticsAlert(project) {
    const today = new Date('2026-06-18'); // Fixing date to match metadata local time
    today.setHours(0, 0, 0, 0);

    const deadlineDate = new Date(project.deadline);
    deadlineDate.setHours(0, 0, 0, 0);

    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (today > deadlineDate && project.current_stage !== 'HANDOVER') {
        return {
            status: 'CRITICAL DELAY',
            message: `CRITICAL DELAY: Overdue by ${Math.abs(diffDays)} days (Deadline: ${project.deadline}).`
        };
    }

    if (diffDays >= 0 && diffDays < 7 && (project.current_stage === 'ENQUIRY')) {
        return {
            status: 'APPROACHING RISK',
            message: `APPROACHING RISK: Deadline in ${diffDays} days (${project.deadline}) but stuck in early ${project.current_stage} stage!`
        };
    }

    return { status: 'ON TRACK', message: null };
}

// REST ENDPOINTS

// 1. GET /api/projects - List all projects + return aggregate card counts
app.get('/api/projects', (req, res) => {
    // Merge project with client info
    const enrichedProjects = projects.map(p => {
        const client = clients.find(c => c.client_id === p.client_id) || {};
        const alert = getAnalyticsAlert(p);
        return {
            ...p,
            client_name: client.name,
            client_email: client.email,
            client_type: client.client_type,
            alert_status: alert.status,
            alert_message: alert.message
        };
    });

    // Calculate aggregate counts
    const activeEnquiries = projects.filter(p => p.current_stage === 'ENQUIRY').length;
    const pendingQuotations = projects.filter(p => p.current_stage === 'QUOTATION').length;
    const highRiskDelayed = projects.filter(p => getAnalyticsAlert(p).status === 'CRITICAL DELAY').length;

    res.json({
        projects: enrichedProjects,
        metrics: {
            activeEnquiries,
            pendingQuotations,
            highRiskDelayed
        }
    });
});

// 2. GET /api/projects/:id - Get deep detail view with room info and historical tracking loops
app.get('/api/projects/:id', (req, res) => {
    const projectId = parseInt(req.params.id);
    const project = projects.find(p => p.project_id === projectId);

    if (!project) {
        return res.status(404).json({ error: 'Project not found' });
    }

    const client = clients.find(c => c.client_id === project.client_id) || null;
    const rooms = room_details.filter(r => r.project_id === projectId);
    const history = workflow_history
        .filter(h => h.project_id === projectId)
        .sort((a, b) => new Date(b.transition_timestamp) - new Date(a.transition_timestamp)); // newest first

    const alert = getAnalyticsAlert(project);

    res.json({
        project,
        client,
        roomDetails: rooms[0] || null, // UI slide-over expects room_details for primary space
        workflowHistory: history,
        analyticsAlert: alert.message ? { status: alert.status, message: alert.message } : null
    });
});

// 3. POST /api/projects - Create project & related details
app.post('/api/projects', (req, res) => {
    const {
        title,
        deadline,
        estimated_budget,
        priority,
        assigned_owner,
        client_name,
        client_email,
        client_phone,
        client_type,
        room_type,
        room_dimensions,
        design_concept_url
    } = req.body;

    // Strict validation
    if (!title || !deadline || (estimated_budget === undefined || estimated_budget === null || estimated_budget === '') || !assigned_owner || !client_name || !client_email || !client_phone || !client_type || !room_type || !room_dimensions) {
        return res.status(400).json({ error: 'Missing required fields for project, client, or room specifications.' });
    }

    // 1. Create client or find existing by email
    let client = clients.find(c => c.email.toLowerCase() === client_email.toLowerCase());
    if (!client) {
        client = {
            client_id: clients.length + 1,
            name: client_name,
            email: client_email.toLowerCase(),
            phone: client_phone,
            client_type: client_type // 'Homeowner' or 'Commercial'
        };
        clients.push(client);
    }

    // 2. Create project
    const newProject = {
        project_id: projects.length + 1,
        client_id: client.client_id,
        title,
        current_stage: 'ENQUIRY', // default initial stage
        priority: priority || 'MEDIUM',
        assigned_owner,
        deadline,
        estimated_budget: parseFloat(estimated_budget) || 0.00,
        is_paid: req.body.is_paid === true || req.body.is_paid === 'true',
        site_visit_date: '',
        site_visit_notes: '',
        design_notes: '',
        quotation_date: '',
        quotation_notes: '',
        materials_selected: '',
        materials_notes: '',
        execution_start_date: '',
        execution_notes: '',
        handover_date: '',
        handover_notes: '',
        created_at: new Date().toISOString()
    };
    projects.push(newProject);

    // 3. Create room details
    const newRoom = {
        room_id: room_details.length + 1,
        project_id: newProject.project_id,
        room_type,
        dimensions: room_dimensions,
        design_concept_url: design_concept_url || ''
    };
    room_details.push(newRoom);

    // 4. Record initial workflow history
    const newHistory = {
        history_id: workflow_history.length + 1,
        project_id: newProject.project_id,
        from_stage: null,
        to_stage: 'ENQUIRY',
        changed_by: assigned_owner,
        remarks: 'Project created and workflow tracking initiated.',
        transition_timestamp: new Date().toISOString()
    };
    workflow_history.push(newHistory);

    res.status(201).json({
        message: 'Project created successfully',
        project: newProject
    });
});

// 4. PUT /api/projects/:id/stage - Validated stage transition mutation
app.put('/api/projects/:id/stage', (req, res) => {
    const projectId = parseInt(req.params.id);
    const { targetStage, changedBy, remarks } = req.body;

    if (!targetStage || !changedBy) {
        return res.status(400).json({ error: 'Missing targetStage or changedBy in request body.' });
    }

    const project = projects.find(p => p.project_id === projectId);
    if (!project) {
        return res.status(404).json({ error: 'Project not found.' });
    }

    const currentStage = project.current_stage;
    
    // Check if stages are identical
    if (currentStage === targetStage) {
        return res.status(400).json({ error: `Project is already in the ${targetStage} stage.` });
    }

    const currentIdx = STAGES.indexOf(currentStage);
    const targetIdx = STAGES.indexOf(targetStage);

    if (targetIdx === -1) {
        return res.status(400).json({ error: `Invalid stage: ${targetStage}` });
    }

    // Progression rules validation:
    // - Forward progression is ONLY allowed to the immediate next stage (targetIdx === currentIdx + 1)
    // - Backward progression (rollback) is allowed to ANY previous stage (targetIdx < currentIdx)
    const isForwardProgression = targetIdx > currentIdx;
    const isValidForwardMove = targetIdx === currentIdx + 1;

    if (isForwardProgression && !isValidForwardMove) {
        return res.status(400).json({
            error: `Out-of-order forward transition blocked. You can only move forward to the immediate next stage (${STAGES[currentIdx + 1]}). Forward jumps (e.g., from ${currentStage} to ${targetStage}) are not allowed.`
        });
    }

    // Perform transition
    project.current_stage = targetStage;

    // Log workflow history entry
    const newHistory = {
        history_id: workflow_history.length + 1,
        project_id: projectId,
        from_stage: currentStage,
        to_stage: targetStage,
        changed_by: changedBy,
        remarks: remarks || `Moved stage from ${currentStage} to ${targetStage}`,
        transition_timestamp: new Date().toISOString()
    };
    workflow_history.push(newHistory);

    res.json({
        message: `Stage successfully updated to ${targetStage}`,
        project,
        transition: newHistory
    });
});

// 5. GET /api/projects/:id/analytics - Explicit analytics banner retrieval route
app.get('/api/projects/:id/analytics', (req, res) => {
    const projectId = parseInt(req.params.id);
    const project = projects.find(p => p.project_id === projectId);

    if (!project) {
        return res.status(404).json({ error: 'Project not found.' });
    }

    const alert = getAnalyticsAlert(project);
    res.json(alert);
});

// 6. PUT /api/projects/:id/payment - Toggle payment status
app.put('/api/projects/:id/payment', (req, res) => {
    const projectId = parseInt(req.params.id);
    const { is_paid } = req.body;

    if (is_paid === undefined || is_paid === null) {
        return res.status(400).json({ error: 'Missing is_paid in request body.' });
    }

    const project = projects.find(p => p.project_id === projectId);
    if (!project) {
        return res.status(404).json({ error: 'Project not found.' });
    }

    project.is_paid = is_paid === true || is_paid === 'true';

    res.json({
        message: `Payment status successfully updated to ${project.is_paid ? 'PAID' : 'UNPAID'}`,
        project
    });
});

// 8. PUT /api/projects/:id/site-visit - Update site visit data
app.put('/api/projects/:id/site-visit', (req, res) => {
    const projectId = parseInt(req.params.id);
    const { site_visit_date, site_visit_notes } = req.body;

    const project = projects.find(p => p.project_id === projectId);
    if (!project) {
        return res.status(404).json({ error: 'Project not found.' });
    }

    project.site_visit_date = site_visit_date || '';
    project.site_visit_notes = site_visit_notes || '';

    res.json({
        message: 'Site visit details updated successfully.',
        project
    });
});

// 9. PUT /api/projects/:id/quotation - Update quotation data
app.put('/api/projects/:id/quotation', (req, res) => {
    const projectId = parseInt(req.params.id);
    const { quotation_date, quotation_notes } = req.body;

    const project = projects.find(p => p.project_id === projectId);
    if (!project) {
        return res.status(404).json({ error: 'Project not found.' });
    }

    project.quotation_date = quotation_date || '';
    project.quotation_notes = quotation_notes || '';

    res.json({
        message: 'Quotation details updated successfully.',
        project
    });
});

// 10. PUT /api/projects/:id/materials - Update materials selection
app.put('/api/projects/:id/materials', (req, res) => {
    const projectId = parseInt(req.params.id);
    const { materials_selected, materials_notes } = req.body;

    const project = projects.find(p => p.project_id === projectId);
    if (!project) {
        return res.status(404).json({ error: 'Project not found.' });
    }

    project.materials_selected = materials_selected || '';
    project.materials_notes = materials_notes || '';

    res.json({
        message: 'Material selection updated successfully.',
        project
    });
});

// 11. PUT /api/projects/:id/execution - Update execution tracking
app.put('/api/projects/:id/execution', (req, res) => {
    const projectId = parseInt(req.params.id);
    const { execution_start_date, execution_notes } = req.body;

    const project = projects.find(p => p.project_id === projectId);
    if (!project) {
        return res.status(404).json({ error: 'Project not found.' });
    }

    project.execution_start_date = execution_start_date || '';
    project.execution_notes = execution_notes || '';

    res.json({
        message: 'Execution tracking updated successfully.',
        project
    });
});

// 12. PUT /api/projects/:id/design - Update design details
app.put('/api/projects/:id/design', (req, res) => {
    const projectId = parseInt(req.params.id);
    const { design_notes } = req.body;

    const project = projects.find(p => p.project_id === projectId);
    if (!project) {
        return res.status(404).json({ error: 'Project not found.' });
    }

    project.design_notes = design_notes || '';

    res.json({
        message: 'Design details updated successfully.',
        project
    });
});

// 13. PUT /api/projects/:id/handover - Update handover details
app.put('/api/projects/:id/handover', (req, res) => {
    const projectId = parseInt(req.params.id);
    const { handover_date, handover_notes } = req.body;

    const project = projects.find(p => p.project_id === projectId);
    if (!project) {
        return res.status(404).json({ error: 'Project not found.' });
    }

    project.handover_date = handover_date || '';
    project.handover_notes = handover_notes || '';

    res.json({
        message: 'Handover details updated successfully.',
        project
    });
});

// 7. GET /api/clients - Retrieve all registered clients
app.get('/api/clients', (req, res) => {
    res.json(clients);
});

// Fallback to index.html for UI shell (SPA styling)
app.use((req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Global error handling middleware (handles JSON parsing crashes)
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Malformed JSON payload. Please check your syntax.' });
    }
    console.error('Unhandled Server Error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
});

// Start listening only when running locally. Vercel imports this app as a
// serverless handler through api/index.js.
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Interior Workflow Tracker server running at http://localhost:${PORT}`);
        console.log(`Press Ctrl+C to stop.`);
    });
}

module.exports = app;
