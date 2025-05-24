import { Router } from "express";
import { LecturerController } from "../controller/lecturer.controller";

const router = Router();
const lecturerController = new LecturerController();
router.use((req, res, next) => {
    console.log('\n=== LECTURER ROUTE REQUEST ===');
    console.log(`⏱️  ${new Date().toISOString()}`);
    console.log(`🌐 ${req.method} ${req.originalUrl}`);
    console.log('📌 Headers:', JSON.stringify(req.headers, null, 2));
    console.log('📦 Body:', JSON.stringify(req.body, null, 2));
    next();
  });
  
  router.post("/signup", async (req, res) => {
    console.log('\n=== LECTURER SIGNUP PROCESS START ===');
    try {
      console.log('🔄 Processing through controller...');
      await lecturerController.signUp(req, res);
    } catch (error) {
      console.error('❌ UNHANDLED ROUTE ERROR:', error);
      return res.status(500).json({
        message: "Internal server error",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      console.log('=== LECTURER SIGNUP PROCESS END ===\n');
    }
  });

router.get("/lecturers", async (req, res) => {
  await lecturerController.all(req, res);
});


router.get("/lecturers/:id", async (req, res) => {
  await lecturerController.one(req, res);
});

router.post("/lecturers/signup", async (req, res) => {
  await lecturerController.signUp(req, res);
});


router.post("/signin", async (req, res) => {
    console.log('\n=== LECTURER SIGNIN ROUTE START ===');
    try {
      console.log('🔄 Processing through controller...');
      await lecturerController.signIn(req, res);
    } catch (error) {
      console.error('❌ UNHANDLED ROUTE ERROR:', error);
      return res.status(500).json({
        message: "Internal server error",
        error: error instanceof Error ? error.message : 'Unknown error',
        debug: { routeError: true }
      });
    } finally {
      console.log('=== LECTURER SIGNIN ROUTE END ===\n');
    }
  });
  
router.put("/lecturers/:id", async (req, res) => {
  await lecturerController.update(req, res);
});

router.delete("/lecturers/:id", async (req, res) => {
  await lecturerController.remove(req, res);
});

export default router;