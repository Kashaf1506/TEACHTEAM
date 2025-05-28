// import express from 'express';
// import cors from 'cors';
// const applicantRouter = require('./routes/applicant.routes').default;
// const lecturerRouter = require('./routes/lecturer.routes').default;
// const courseRouter = require('./routes/course.routes').default;
// const applicationRouter = require('./routes/application.routes').default;
// const skillRouter = require('./routes/skill.routes').default;
// import { AppDataSource } from './migrations/data-source';

// const PORT = process.env.PORT || 3001;

// async function startServer() {
//   try {
//     console.log('Initializing database connection...');
//     await AppDataSource.initialize();
//     console.log("✅ Data Source initialized");
//     console.log('📝 Entities registered:', AppDataSource.entityMetadatas.map(e => e.name));

//     const app = express();
//     console.log('🚀 Express app created');

//     // Enhanced CORS configuration
//     app.use(cors({
//       origin: 'http://localhost:3000',
//       methods: ['GET', 'POST', 'PUT', 'DELETE'],
//       allowedHeaders: ['Content-Type', 'Authorization']
//     }));
//     console.log('🔧 CORS middleware configured');

//     // Body parser with size limit
//     app.use(express.json({ limit: '10mb' }));
//     console.log('📦 Body parser middleware configured');

//     // Request logging middleware
//     app.use((req, res, next) => {
//       console.log('\n=== NEW REQUEST ===');
//       console.log(`⏱️  ${new Date().toISOString()}`);
//       console.log(`🌐 ${req.method} ${req.path}`);
//       console.log('📌 Headers:', req.headers);
//       console.log('📦 Body:', req.body);
//       console.log('🔍 Query:', req.query);
//       next();
//     });

//     // Test route
//     app.get('/', (req, res) => {
//       console.log('🏠 Root route called');
//       res.send('Server is running');
//     });

//     // API Routes with enhanced logging
//     console.log('\n🔄 Mounting routes...');
//     app.use("/applicants", (req, res, next) => {
//       console.log('📨 Request reached /applicants router');
//       next();
//     }, applicantRouter);
    
//     app.use("/lecturers", (req, res, next) => {
//       console.log('📨 Request reached /lecturers router');
//       next();
//     }, lecturerRouter);
    
//     app.use("/courses", courseRouter);
//     app.use("/applications", applicationRouter);
//     app.use("/skills", skillRouter);

//     // Route debugger
//     console.log('\n🔍 Route Debug:');
//     app._router.stack.forEach((layer: any) => {
//       if (layer.route) {
//         console.log(`🛣️  ROUTE: ${layer.route.stack[0].method.toUpperCase()} ${layer.route.path}`);
//       } else if (layer.name === 'router') {
//         console.log(`🧩 MOUNTED ROUTER at: ${layer.regexp}`);
//         layer.handle.stack.forEach((routeLayer: any) => {
//           if (routeLayer.route) {
//             console.log(`  ➡️ ${routeLayer.route.stack[0].method.toUpperCase()} ${routeLayer.route.path}`);
//           }
//         });
//       }
//     });

//     // Error handling middleware
//     app.use((err: any, req: any, res: any, next: any) => {
//       console.error('🔥 ERROR:', err);
//       res.status(500).json({ 
//         message: 'Internal server error',
//         error: err.message 
//       });
//     });

//     app.listen(PORT, () => {
//       console.log(`\n🎉 Server running at http://localhost:${PORT}`);
//       console.log('🔍 Ready to debug!');
//     });

//   } catch (err) {
//     console.error('\n💥 SERVER STARTUP FAILED:');
//     console.error(err);
//     process.exit(1);
//   }
// }

// startServer();

// src/index.ts

// src/index.ts

import express from 'express';
import cors from 'cors';
import { AppDataSource } from './migrations/data-source';

const applicantRouter       = require('./routes/applicant.routes').default;
const lecturerRouter        = require('./routes/lecturer.routes').default;
const courseRouter          = require('./routes/course.routes').default;
const lecturerCourseRouter  = require('./routes/lecturer-course.routes').default;
const applicationRouter     = require('./routes/application.routes').default;
const skillRouter           = require('./routes/skill.routes').default;

const PORT = process.env.PORT || 3001;

async function startServer() {
  try {
    console.log('Initializing database connection...');
    await AppDataSource.initialize();
    console.log("✅ Data Source initialized");
    console.log('📝 Entities registered:', AppDataSource.entityMetadatas.map(e => e.name));

    const app = express();
    console.log('🚀 Express app created');

    // Enhanced CORS configuration
    app.use(cors({
      origin: 'http://localhost:3000',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization']
    }));
    console.log('🔧 CORS middleware configured');

    // Body parser with size limit
    app.use(express.json({ limit: '10mb' }));
    console.log('📦 Body parser middleware configured');

    // Request logging middleware
    app.use((req, res, next) => {
      console.log('\n=== NEW REQUEST ===');
      console.log(`⏱️  ${new Date().toISOString()}`);
      console.log(`🌐 ${req.method} ${req.originalUrl}`);
      console.log('📌 Headers:', req.headers);
      console.log('📦 Body:', req.body);
      console.log('🔍 Query:', req.query);
      next();
    });

    // Test route
    app.get('/', (req, res) => {
      console.log('🏠 Root route called');
      res.send('Server is running');
    });

    console.log('\n🔄 Mounting routes...');
    // Applicants
    app.use(
      "/applicants",
      (req, res, next) => { console.log('📨 Request reached /applicants'); next(); },
      applicantRouter
    );
    // Lecturers
    app.use(
      "/lecturers",
      (req, res, next) => { console.log('📨 Request reached /lecturers'); next(); },
      lecturerRouter
    );
    // Courses
    app.use(
      "/courses",
      (req, res, next) => { console.log('📨 Request reached /courses'); next(); },
      courseRouter
    );
    // Lecturer-Course assignments
    app.use(
      "/",
      (req, res, next) => {
        if (req.path.startsWith('/lecturer-courses')) {
          console.log('📨 Request reached /lecturer-courses');
        }
        next();
      },
      lecturerCourseRouter
    );
    // Applications
    app.use(
      "/applications",
      (req, res, next) => { console.log('📨 Request reached /applications'); next(); },
      applicationRouter
    );
    // Skills
    app.use(
      "/skills",
      (req, res, next) => { console.log('📨 Request reached /skills'); next(); },
      skillRouter
    );

    // Route debugger
    console.log('\n🔍 Route Debug:');
    ;(app as any)._router.stack.forEach((layer: any) => {
      if (layer.route) {
        console.log(`🛣️  ROUTE: ${layer.route.stack[0].method.toUpperCase()} ${layer.route.path}`);
      } else if (layer.name === 'router') {
        console.log(`🧩 MOUNTED ROUTER at: ${layer.regexp}`);
        layer.handle.stack.forEach((routeLayer: any) => {
          if (routeLayer.route) {
            console.log(`  ➡️ ${routeLayer.route.stack[0].method.toUpperCase()} ${routeLayer.route.path}`);
          }
        });
      }
    });

    // Error handling middleware
    app.use((err: any, _req: any, res: any, _next: any) => {
      console.error('🔥 ERROR:', err);
      res.status(500).json({
        message: 'Internal server error',
        error: err.message
      });
    });

    app.listen(PORT, () => {
      console.log(`\n🎉 Server running at http://localhost:${PORT}`);
      console.log('🔍 Ready to debug!');
    });

  } catch (err) {
    console.error('\n💥 SERVER STARTUP FAILED:');
    console.error(err);
    process.exit(1);
  }
}

startServer();
