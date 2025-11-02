
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import DelhiViewer from "../components/DelhiViewer";
import TerminalEffect from "../components/TerminalEffect";
import "./Dashboard.css";

const Dashboard = () => {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [projectDetails, setProjectDetails] = useState({
    name: "",
    organization: "",
    role: "",
    purpose: "",
    city: "Delhi",
    subscription: "starter",
    goals: "",
    dataSource: "",
  });

  const [interventions, setInterventions] = useState([]);
  const [selectedTool, setSelectedTool] = useState(null);

  const interventionTools = [
    { id: "capture", name: "CO₂ Capture Unit", icon: "🏭", description: "Industrial CO₂ capture" },
    { id: "garden", name: "Vertical Garden", icon: "🌿", description: "Living walls for air purification" },
    { id: "solar", name: "Solar Panels", icon: "☀️", description: "Renewable energy generation" },
    { id: "park", name: "Urban Park", icon: "🌳", description: "Green spaces for carbon absorption" },
  ];

  const handleProjectDetailsChange = (e) => {
    setProjectDetails({ ...projectDetails, [e.target.name]: e.target.value });
  };

  const handleOnboardingSubmit = (e) => {
    e.preventDefault();
    setShowOnboarding(false);
  };

  const handleToolSelect = (toolId) => setSelectedTool(toolId);

  const handleInterventionAdd = (intervention) => {
    setInterventions((prev) => [...prev, intervention]);
    setSelectedTool(null);
  };

  const removeIntervention = (id) => {
    setInterventions(interventions.filter((i) => i.id !== id));
  };

  const toggleMinimize = () => setIsMinimized(!isMinimized);
  const closeOnboarding = () => setShowOnboarding(false);

  return (
    <div className="dashboard">
      {/* =============== Onboarding Overlay =============== */}
      <AnimatePresence>
        {showOnboarding && (
          <motion.div
            className="onboarding-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={`onboarding-modal ${isMinimized ? "minimized" : ""}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: isMinimized ? 0.5 : 1, opacity: isMinimized ? 0.8 : 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              {!isMinimized ? (
                <>
                  <div className="onboarding-header">
                    <h2>Welcome to Verde Dashboard</h2>
                    <div className="onboarding-controls">
                      <button className="minimize-btn" onClick={toggleMinimize}>−</button>
                      <button className="close-btn" onClick={closeOnboarding}>×</button>
                    </div>
                  </div>
                  <p>Please provide some details to get started</p>
                  <form onSubmit={handleOnboardingSubmit} className="onboarding-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input type="text" id="name" name="name" value={projectDetails.name} onChange={handleProjectDetailsChange} required />
                      </div>
                      <div className="form-group">
                        <label htmlFor="organization">Organization</label>
                        <input type="text" id="organization" name="organization" value={projectDetails.organization} onChange={handleProjectDetailsChange} required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="role">Role</label>
                      <select id="role" name="role" value={projectDetails.role} onChange={handleProjectDetailsChange} required>
                        <option value="">Select your role</option>
                        <option value="planner">City Planner</option>
                        <option value="architect">Green Architect</option>
                        <option value="researcher">Researcher</option>
                        <option value="policy">Policy Maker</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="onboarding-actions">
                      <button type="submit" className="btn primary-btn">Start Exploring</button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="minimized-header">
                  <h3>Dashboard Setup</h3>
                  <div className="minimized-controls">
                    <button className="restore-btn" onClick={toggleMinimize}>+</button>
                    <button className="close-btn" onClick={closeOnboarding}>×</button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =============== Header =============== */}
      <div className="dashboard-header">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          CO₂ Digital Twin Dashboard
        </motion.h1>
        <motion.div
          className="dashboard-header-actions"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p>{projectDetails.city}, India</p>
          <Link to="/" className="btn secondary-btn">Back to Home</Link>
        </motion.div>
      </div>

      {/* =============== Main Content =============== */}
      <div className="dashboard-content">
        {/* Left Control Panel */}
        <div className="control-panel">
          <TerminalEffect className="project-details-wrapper">
            <motion.div className="project-details">
              <h2>Project Details</h2>
              <div className="project-info">
                <p><strong>User:</strong> {projectDetails.name || "Not set"}</p>
                <p><strong>Organization:</strong> {projectDetails.organization || "Not set"}</p>
                <p><strong>Role:</strong> {projectDetails.role || "Not set"}</p>
                <p><strong>City:</strong> {projectDetails.city || "Not set"}</p>
              </div>
            </motion.div>
          </TerminalEffect>

          <TerminalEffect className="intervention-tools-wrapper">
            <motion.div className="intervention-tools">
              <h2>CO₂ Interventions</h2>
              <div className="tools-grid">
                {interventionTools.map((tool) => (
                  <motion.div
                    key={tool.id}
                    className={`tool-card ${selectedTool === tool.id ? "selected" : ""}`}
                    onClick={() => handleToolSelect(tool.id)}
                  >
                    <div className="tool-icon">{tool.icon}</div>
                    <div className="tool-name">{tool.name}</div>
                    <div className="tool-description">{tool.description}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </TerminalEffect>

          <TerminalEffect className="applied-interventions-wrapper">
            <motion.div className="applied-interventions">
              <h2>Applied Interventions</h2>
              {interventions.length === 0 ? (
                <p className="no-interventions">No interventions applied yet</p>
              ) : (
                <div className="interventions-list">
                  {interventions.map((intervention) => (
                    <motion.div key={intervention.id} className="intervention-item">
                      <div className="intervention-info">
                        <div className="intervention-icon">{intervention.icon}</div>
                        <div className="intervention-details">
                          <h4>{intervention.name}</h4>
                          <p>
                            Position: {intervention.position[0].toFixed(4)},{" "}
                            {intervention.position[1].toFixed(4)}
                          </p>
                        </div>
                      </div>
                      <button className="remove-btn" onClick={() => removeIntervention(intervention.id)}>×</button>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </TerminalEffect>
        </div>

        {/* Right Map Panel */}
        <div className="map-container">
          <DelhiViewer
            interventions={interventions}
            onInterventionAdd={handleInterventionAdd}
            selectedIntervention={selectedTool}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
