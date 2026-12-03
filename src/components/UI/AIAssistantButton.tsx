import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./AIAssistantButton.css";

/**
 * Floating entry to Maya, the AI assistant: a glowing gradient orb with an
 * AI spark, inside a slowly turning ring, plus a single label on desktop.
 * Motion is pure CSS and stops for reduced-motion visitors.
 */
const AIAssistantButton: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="ai-assistant-container">
      <button type="button" className="ai-dock" onClick={() => navigate("/ai-chat")} aria-label={t("pages.maya.aria")}>
        <span className="ai-dock__orb">
          <span className="ai-dock__ring" aria-hidden="true" />
          <span className="ai-dock__core" aria-hidden="true">
            <span className="ai-dock__blob ai-dock__blob--a" />
            <span className="ai-dock__blob ai-dock__blob--b" />
            {/* Four-point AI spark */}
            <svg className="ai-dock__spark" viewBox="0 0 24 24">
              <path d="M12 2.5c.5 4.6 2.9 7 7.5 7.5-4.6.5-7 2.9-7.5 7.5-.5-4.6-2.9-7-7.5-7.5 4.6-.5 7-2.9 7.5-7.5Z" />
              <path className="ai-dock__spark-mini" d="M18.5 15.5c.2 1.5 1 2.3 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.2 2.3-1 2.5-2.5Z" />
            </svg>
          </span>
          <span className="ai-dock__status" aria-hidden="true" />
        </span>
        <span className="ai-dock__title">{t("pages.maya.title")}</span>
      </button>
    </div>
  );
};

export default AIAssistantButton;
