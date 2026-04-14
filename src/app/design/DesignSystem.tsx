import React from "react";
import { theme } from "@/lib/theme";

const ComponentShowcase = () => {
  return (
    <div
      style={{
        fontFamily: theme.typography.fonts.base,
        color: theme.colors.texts.DEFAULT,
        backgroundColor: theme.colors.backgrounds.DEFAULT,
        padding: theme.spacing.padding.page,
        maxWidth: theme.spacing.container.lg,
        margin: "0 auto",
      }}
    >
      <h1
        style={{
          fontSize: theme.typography.sizes["3xl"],
          fontWeight: theme.typography.weights.bold,
          marginBottom: "2rem",
          color: theme.colors.primary.DEFAULT,
        }}
      >
        SyncAI Revised Component Showcase
      </h1>

      {/* Buttons Section */}
      <section style={{ marginBottom: "3rem" }}>
        <h2
          style={{
            fontSize: theme.typography.sizes["2xl"],
            fontWeight: theme.typography.weights.semibold,
            marginBottom: "1rem",
          }}
        >
          Buttons
        </h2>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          {/* Primary Buttons */}
          <button
            style={{
              backgroundColor: theme.colors.primary.DEFAULT,
              color: "white",
              border: "none",
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.padding.button,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.medium,
              cursor: "pointer",
            }}
          >
            Primary Button
          </button>

          <button
            style={{
              backgroundColor: theme.colors.primary.light,
              color: "white",
              border: "none",
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.padding.button,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.medium,
              cursor: "pointer",
            }}
          >
            Primary Light
          </button>

          <button
            style={{
              backgroundColor: "transparent",
              color: theme.colors.primary.DEFAULT,
              border: `1px solid ${theme.colors.primary.DEFAULT}`,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.padding.button,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.medium,
              cursor: "pointer",
            }}
          >
            Outline Button
          </button>

          {/* Secondary Button */}
          <button
            style={{
              backgroundColor: theme.colors.secondary.DEFAULT,
              color: "white",
              border: "none",
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.padding.button,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.medium,
              cursor: "pointer",
            }}
          >
            Secondary
          </button>

          {/* Accent Button */}
          <button
            style={{
              backgroundColor: theme.colors.accent.DEFAULT,
              color: "white",
              border: "none",
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.padding.button,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.medium,
              cursor: "pointer",
            }}
          >
            Accent
          </button>

          {/* Status Buttons */}
          <button
            style={{
              backgroundColor: theme.colors.semantic.success.base,
              color: "white",
              border: "none",
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.padding.button,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.medium,
              cursor: "pointer",
            }}
          >
            Success
          </button>

          <button
            style={{
              backgroundColor: theme.colors.semantic.warning.base,
              color: "white",
              border: "none",
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.padding.button,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.medium,
              cursor: "pointer",
            }}
          >
            Warning
          </button>

          <button
            style={{
              backgroundColor: theme.colors.semantic.error.base,
              color: "white",
              border: "none",
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.padding.button,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.medium,
              cursor: "pointer",
              opacity: 0.6,
            }}
          >
            Disabled
          </button>
        </div>
      </section>

      {/* Cards Section */}
      <section style={{ marginBottom: "3rem" }}>
        <h2
          style={{
            fontSize: theme.typography.sizes["2xl"],
            fontWeight: theme.typography.weights.semibold,
            marginBottom: "1rem",
          }}
        >
          Cards
        </h2>
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          {/* Assignment Card */}
          <div
            style={{
              backgroundColor: theme.colors.backgrounds.white,
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.padding.card,
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
              width: "280px",
            }}
          >
            <h3
              style={{
                fontSize: theme.typography.sizes.lg,
                fontWeight: theme.typography.weights.semibold,
                marginBottom: "0.5rem",
                color: theme.colors.primary.DEFAULT,
              }}
            >
              Assignment Card
            </h3>
            <p
              style={{
                fontSize: theme.typography.sizes.base,
                color: theme.colors.texts.secondary,
                marginBottom: "1rem",
              }}
            >
              CS101 Final Project due in 3 days
            </p>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span
                style={{
                  fontSize: theme.typography.sizes.sm,
                  color: theme.colors.secondary.DEFAULT,
                  fontWeight: theme.typography.weights.medium,
                }}
              >
                High Priority
              </span>
              <button
                style={{
                  backgroundColor: theme.colors.primary.DEFAULT,
                  color: "white",
                  border: "none",
                  borderRadius: theme.borderRadius.md,
                  padding: "0.3rem 0.75rem",
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.medium,
                  cursor: "pointer",
                }}
              >
                View Details
              </button>
            </div>
          </div>

          {/* Event Card */}
          <div
            style={{
              backgroundColor: theme.colors.backgrounds.white,
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.padding.card,
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
              width: "280px",
              borderLeft: `4px solid ${theme.colors.secondary.DEFAULT}`,
            }}
          >
            <h3
              style={{
                fontSize: theme.typography.sizes.lg,
                fontWeight: theme.typography.weights.semibold,
                marginBottom: "0.5rem",
                color: theme.colors.texts.DEFAULT,
              }}
            >
              Study Session
            </h3>
            <p
              style={{
                fontSize: theme.typography.sizes.base,
                color: theme.colors.texts.secondary,
                marginBottom: "1rem",
              }}
            >
              Group study for Math exam - Library Room 204
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: theme.typography.sizes.sm,
                  color: theme.colors.texts.tertiary,
                }}
              >
                Today, 3:00 PM
              </span>
              <button
                style={{
                  backgroundColor: "transparent",
                  color: theme.colors.secondary.DEFAULT,
                  border: `1px solid ${theme.colors.secondary.DEFAULT}`,
                  borderRadius: theme.borderRadius.md,
                  padding: "0.3rem 0.75rem",
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.medium,
                  cursor: "pointer",
                }}
              >
                Set Reminder
              </button>
            </div>
          </div>

          {/* Wellness Card */}
          <div
            style={{
              backgroundColor: theme.colors.accent.light,
              color: "white",
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.padding.card,
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
              width: "280px",
            }}
          >
            <h3
              style={{
                fontSize: theme.typography.sizes.lg,
                fontWeight: theme.typography.weights.semibold,
                marginBottom: "0.5rem",
              }}
            >
              Wellness Check
            </h3>
            <p
              style={{
                fontSize: theme.typography.sizes.base,
                marginBottom: "1rem",
                opacity: 0.9,
              }}
            >
              {/* You&apos;ve been studying for 2 hours. Time for a short break! */}
            </p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                  color: "white",
                  border: "none",
                  borderRadius: theme.borderRadius.md,
                  padding: "0.3rem 0.75rem",
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.medium,
                  cursor: "pointer",
                  flex: 1,
                }}
              >
                Dismiss
              </button>
              <button
                style={{
                  backgroundColor: "white",
                  color: theme.colors.accent.DEFAULT,
                  border: "none",
                  borderRadius: theme.borderRadius.md,
                  padding: "0.3rem 0.75rem",
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.medium,
                  cursor: "pointer",
                  flex: 1,
                }}
              >
                Take Break
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Card */}
      <section style={{ marginBottom: "3rem" }}>
        <h2
          style={{
            fontSize: theme.typography.sizes["2xl"],
            fontWeight: theme.typography.weights.semibold,
            marginBottom: "1rem",
          }}
        >
          Progress Card
        </h2>
        <div
          style={{
            backgroundColor: theme.colors.backgrounds.white,
            borderRadius: theme.borderRadius.lg,
            padding: theme.spacing.padding.card,
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
            maxWidth: "500px",
          }}
        >
          <h3
            style={{
              fontSize: theme.typography.sizes.xl,
              fontWeight: theme.typography.weights.semibold,
              marginBottom: "0.75rem",
              color: theme.colors.primary.DEFAULT,
            }}
          >
            Weekly Progress
          </h3>

          <div style={{ marginBottom: "1.5rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.5rem",
              }}
            >
              <span style={{ fontWeight: theme.typography.weights.medium }}>
                Assignments Completed
              </span>
              <span>8/12</span>
            </div>
            <div
              style={{
                height: "8px",
                backgroundColor: theme.colors.backgrounds.gray,
                borderRadius: theme.borderRadius.full,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "66%",
                  height: "100%",
                  backgroundColor: theme.colors.primary.DEFAULT,
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.5rem",
              }}
            >
              <span style={{ fontWeight: theme.typography.weights.medium }}>
                Study Goal
              </span>
              <span>12/20 hours</span>
            </div>
            <div
              style={{
                height: "8px",
                backgroundColor: theme.colors.backgrounds.gray,
                borderRadius: theme.borderRadius.full,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "60%",
                  height: "100%",
                  backgroundColor: theme.colors.secondary.DEFAULT,
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.5rem",
              }}
            >
              <span style={{ fontWeight: theme.typography.weights.medium }}>
                Wellness Score
              </span>
              <span>Good (75%)</span>
            </div>
            <div
              style={{
                height: "8px",
                backgroundColor: theme.colors.backgrounds.gray,
                borderRadius: theme.borderRadius.full,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "75%",
                  height: "100%",
                  backgroundColor: theme.colors.accent.DEFAULT,
                }}
              />
            </div>
          </div>

          <button
            style={{
              backgroundColor: theme.colors.primary.DEFAULT,
              color: "white",
              border: "none",
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.padding.button,
              fontSize: theme.typography.sizes.base,
              fontWeight: theme.typography.weights.medium,
              cursor: "pointer",
              width: "100%",
            }}
          >
            View Detailed Analytics
          </button>
        </div>
      </section>

      {/* Badges & Tags */}
      <section style={{ marginBottom: "3rem" }}>
        <h2
          style={{
            fontSize: theme.typography.sizes["2xl"],
            fontWeight: theme.typography.weights.semibold,
            marginBottom: "1rem",
          }}
        >
          Badges & Tags
        </h2>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <span
            style={{
              backgroundColor: theme.colors.primary.light,
              color: "white",
              borderRadius: theme.borderRadius.full,
              padding: "0.25rem 0.75rem",
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
            }}
          >
            CS101
          </span>
          <span
            style={{
              backgroundColor: theme.colors.secondary.light,
              color: "white",
              borderRadius: theme.borderRadius.full,
              padding: "0.25rem 0.75rem",
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
            }}
          >
            Mathematics
          </span>
          <span
            style={{
              backgroundColor: theme.colors.accent.light,
              color: "white",
              borderRadius: theme.borderRadius.full,
              padding: "0.25rem 0.75rem",
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
            }}
          >
            Study Group
          </span>
          <span
            style={{
              backgroundColor: theme.colors.semantic.success.light,
              color: "white",
              borderRadius: theme.borderRadius.full,
              padding: "0.25rem 0.75rem",
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
            }}
          >
            Completed
          </span>
          <span
            style={{
              backgroundColor: theme.colors.semantic.warning.light,
              color: "white",
              borderRadius: theme.borderRadius.full,
              padding: "0.25rem 0.75rem",
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
            }}
          >
            Due Soon
          </span>
          <span
            style={{
              backgroundColor: theme.colors.semantic.error.light,
              color: "white",
              borderRadius: theme.borderRadius.full,
              padding: "0.25rem 0.75rem",
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
            }}
          >
            Overdue
          </span>
          <span
            style={{
              backgroundColor: "transparent",
              color: theme.colors.primary.DEFAULT,
              border: `1px solid ${theme.colors.primary.DEFAULT}`,
              borderRadius: theme.borderRadius.full,
              padding: "0.25rem 0.75rem",
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
            }}
          >
            Optional
          </span>
        </div>
      </section>

      {/* AI Assistant Card */}
      <section style={{ marginBottom: "3rem" }}>
        <h2
          style={{
            fontSize: theme.typography.sizes["2xl"],
            fontWeight: theme.typography.weights.semibold,
            marginBottom: "1rem",
          }}
        >
          AI Assistant
        </h2>
        <div
          style={{
            backgroundColor: theme.colors.backgrounds.white,
            borderRadius: theme.borderRadius.xl,
            padding: theme.spacing.padding.card,
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
            maxWidth: "500px",
            border: `1px solid ${theme.colors.backgrounds.gray}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "1rem",
              gap: "0.75rem",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: theme.colors.primary.light,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: theme.typography.weights.bold,
              }}
            >
              AI
            </div>
            <div>
              <h4
                style={{
                  margin: 0,
                  fontWeight: theme.typography.weights.semibold,
                }}
              >
                SyncAI Assistant
              </h4>
              <p
                style={{
                  margin: 0,
                  fontSize: theme.typography.sizes.sm,
                  color: theme.colors.texts.tertiary,
                }}
              >
                Always here to help
              </p>
            </div>
          </div>

          <p
            style={{
              backgroundColor: theme.colors.backgrounds.light,
              padding: "0.75rem 1rem",
              borderRadius: theme.borderRadius.lg,
              margin: "0 0 1rem 0",
              fontSize: theme.typography.sizes.base,
              color: theme.colors.texts.DEFAULT,
            }}
          >
            I notice you have 3 assignments due this week. Would you like me to
            help you create a study plan to manage your time effectively?
          </p>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              style={{
                backgroundColor: theme.colors.backgrounds.gray,
                color: theme.colors.texts.DEFAULT,
                border: "none",
                borderRadius: theme.borderRadius.md,
                padding: "0.5rem 1rem",
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                cursor: "pointer",
                flex: 1,
              }}
            >
              Not now
            </button>
            <button
              style={{
                backgroundColor: theme.colors.primary.DEFAULT,
                color: "white",
                border: "none",
                borderRadius: theme.borderRadius.md,
                padding: "0.5rem 1rem",
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                cursor: "pointer",
                flex: 1,
              }}
            >
              Create plan
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ComponentShowcase;
