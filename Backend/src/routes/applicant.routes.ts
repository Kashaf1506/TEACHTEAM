import { Router } from "express";
import { ApplicantController } from "../controller/applicant.controller";

const router = Router();
const applicantController = new ApplicantController();

router.get("/applicants", async (req, res) => {
  await applicantController.all(req, res);
});

router.get("/applicants/:id", async (req, res) => {
  await applicantController.one(req, res);
});

  

router.post("/applicants/signup", async (req, res) => {
  await applicantController.signUp(req, res);
});

router.post("/signin", async (req, res) => {
    console.log('\n=== APPLICANT SIGNIN ROUTE START ===');
    try {
      console.log('🔄 Processing through controller...');
      await applicantController.signIn(req, res);
    } catch (error) {
      console.error('❌ UNHANDLED ROUTE ERROR:', error);
      return res.status(500).json({
        message: "Internal server error",
        error: error instanceof Error ? error.message : 'Unknown error',
        debug: { routeError: true }
      });
    } finally {
      console.log('=== APPLICANT SIGNIN ROUTE END ===\n');
    }
  });

router.put("/applicants/:id", async (req, res) => {
  await applicantController.update(req, res);
});

router.delete("/applicants/:id", async (req, res) => {
  await applicantController.remove(req, res);
});

// Debug middleware for all applicant routes
router.use((req, res, next) => {
    console.log('\n=== APPLICANT ROUTE REQUEST ===');
    console.log(`⏱️  ${new Date().toISOString()}`);
    console.log(`🌐 ${req.method} ${req.originalUrl}`);
    console.log('📌 Headers:', JSON.stringify(req.headers, null, 2));
    console.log('📦 Body:', JSON.stringify(req.body, null, 2));
    next();
  });
  
  router.post("/signup", async (req, res) => {
    console.log('\n=== APPLICANT SIGNUP PROCESS START ===');
    try {
      console.log('🔄 Processing through controller...');
      await applicantController.signUp(req, res);
    } catch (error) {
      console.error('❌ UNHANDLED ROUTE ERROR:', error);
      return res.status(500).json({
        message: "Internal server error",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      console.log('=== APPLICANT SIGNUP PROCESS END ===\n');
    }
  });
  

export default router;