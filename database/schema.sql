-- database/schema.sql
-- Physical Relational Database Architecture for Glory Simon Interiors Workflow Tracker

-- Create clients table
CREATE TABLE IF NOT EXISTS clients (
    client_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    client_type VARCHAR(20) NOT NULL CHECK (client_type IN ('Homeowner', 'Commercial')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create projects table with stage and priority tracking
CREATE TABLE IF NOT EXISTS projects (
    project_id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    current_stage VARCHAR(30) NOT NULL DEFAULT 'ENQUIRY' CHECK (
        current_stage IN ('ENQUIRY', 'SITE_VISIT', 'QUOTATION', 'DESIGN', 'MATERIAL_SELECTION', 'EXECUTION', 'HANDOVER')
    ),
    priority VARCHAR(20) NOT NULL DEFAULT 'MEDIUM' CHECK (
        priority IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')
    ),
    assigned_owner VARCHAR(100) NOT NULL,
    deadline DATE NOT NULL,
    estimated_budget DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    is_paid BOOLEAN NOT NULL DEFAULT FALSE,
    site_visit_date DATE,
    site_visit_notes TEXT,
    design_notes TEXT,
    quotation_date DATE,
    quotation_notes TEXT,
    materials_selected TEXT,
    materials_notes TEXT,
    execution_start_date DATE,
    execution_notes TEXT,
    handover_date DATE,
    handover_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(client_id) ON DELETE RESTRICT
);

-- Create room_details table (structural dimensions and concept references)
CREATE TABLE IF NOT EXISTS room_details (
    room_id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    room_type VARCHAR(100) NOT NULL, -- e.g., 'Kitchen', 'Living Room', 'Master Bedroom'
    dimensions VARCHAR(100) NOT NULL, -- e.g., '14ft x 16ft x 10ft'
    design_concept_url VARCHAR(255),  -- external link or design link
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE
);

-- Create workflow_history table for auditing stage changes
CREATE TABLE IF NOT EXISTS workflow_history (
    history_id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    from_stage VARCHAR(30) CHECK (
        from_stage IS NULL OR from_stage IN ('ENQUIRY', 'SITE_VISIT', 'QUOTATION', 'DESIGN', 'MATERIAL_SELECTION', 'EXECUTION', 'HANDOVER')
    ),
    to_stage VARCHAR(30) NOT NULL CHECK (
        to_stage IN ('ENQUIRY', 'SITE_VISIT', 'QUOTATION', 'DESIGN', 'MATERIAL_SELECTION', 'EXECUTION', 'HANDOVER')
    ),
    changed_by VARCHAR(100) NOT NULL, -- tracks user name/role making the change
    remarks TEXT,
    transition_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE
);
