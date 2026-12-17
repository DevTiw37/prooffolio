// Registers ProofFolio's page operations with the browser agent runtime.
import { App } from "./script.js";

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.getPortfolioStateAction());
    actions.register(SiteActions.verifyLiveProjectAction());
    actions.register(SiteActions.bookInterviewAction());
  }

  static getPortfolioStateAction() {
    return {
      name: "get_portfolio_state",
      description: "Read Devesh Tiwari's verified profile, education, internships, certifications, technical skills, all projects (with IDs, stacks, proof metrics, honest limits, and cached probe results), open interview slots, current session bookings with bookingVersion, unsupported request rules, and today's ISO timestamp. Call this first before answering questions or booking.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: () => App.page.getState()
    };
  }

  static verifyLiveProjectAction() {
    return {
      name: "verify_live_project",
      description: "Run a real-time browser HTTP reachability and latency probe against a project's live deployment URL and fetch live GitHub repository telemetry (language, stars, last push timestamp) from api.github.com. Use a valid projectId from website_get_portfolio_state.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["projectId"],
        properties: {
          projectId: {
            type: "string",
            enum: App.projectIds(),
            description: "Project identifier from website_get_portfolio_state (e.g. datawatch, eigenfaces, wolfa, rfm_dashboard)."
          }
        }
      },
      execute: (args) => App.page.verifyProject(args.projectId)
    };
  }

  static bookInterviewAction() {
    return {
      name: "book_interview",
      description: "Reserve an open interview slot with Devesh Tiwari. Always read website_get_portfolio_state first in the same turn to verify open slotIds and get the current bookingVersion. The browser asks the visitor to confirm before executing.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["recruiterName", "company", "recruiterEmail", "roleTitle", "slotId", "expectedVersion"],
        properties: {
          recruiterName: {
            type: "string",
            maxLength: 80,
            description: "Full name of the recruiter or hiring manager."
          },
          company: {
            type: "string",
            maxLength: 100,
            description: "Company or organization name."
          },
          recruiterEmail: {
            type: "string",
            maxLength: 120,
            description: "Work email address of the recruiter."
          },
          roleTitle: {
            type: "string",
            maxLength: 100,
            description: "Role or position title being discussed."
          },
          slotId: {
            type: "string",
            enum: App.slotIds(),
            description: "Exact open slot id from website_get_portfolio_state."
          },
          expectedVersion: {
            type: "integer",
            minimum: 1,
            description: "Current bookingVersion from website_get_portfolio_state."
          }
        }
      },
      execute: (args) => App.page.bookInterview(args)
    };
  }
}

export const registerActions = SiteActions.registerActions;
