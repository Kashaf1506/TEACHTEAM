import { ApplicantController } from "../src/controller/applicant.controller";

describe("ApplicantController Unit Tests", () => {
  let controller: ApplicantController;
  let mockRepo: any;
  let mockReq: any;
  let mockRes: any;

  beforeEach(() => {
    // Create a mock repository object with jest.fn() methods
    mockRepo = {
      find: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
      remove: jest.fn(),
    };

    controller = new ApplicantController();
    // Inject the mock repository into the controller instance
    (controller as any).applicantRepository = mockRepo;

    // Mock the Express response object with chained .status().json()
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  });

  /**
   * Test 1: 'all' method returns all applicants successfully
   */
  test("all() returns all applicants", async () => {
    const applicants = [{ id: 1, firstName: "John" }];
    mockRepo.find.mockResolvedValue(applicants);

    mockReq = {}; // no parameters needed for 'all'

    await controller.all(mockReq, mockRes);

    expect(mockRepo.find).toHaveBeenCalled();
    expect(mockRes.json).toHaveBeenCalledWith(applicants);
  });

  /**
   * Test 2: 'one' method returns applicant by ID if found
   */
  test("one() returns applicant when found", async () => {
    const applicant = {
      id: 1,
      firstName: "Jane",
      lastName: "Doe",
      email: "jane@example.com",
      joinDate: new Date("2020-01-01"),
    };
    mockRepo.findOne.mockResolvedValue(applicant);
    mockReq = { params: { id: "1" } };

    await controller.one(mockReq, mockRes);

    expect(mockRepo.findOne).toHaveBeenCalledWith({
      where: { id: 1 },
      select: ["id", "firstName", "lastName", "email", "joinDate"],
    });
    expect(mockRes.json).toHaveBeenCalledWith(applicant);
  });

  /**
   * Test 3: 'one' method returns 404 if applicant not found
   */
  test("one() returns 404 if applicant not found", async () => {
    mockRepo.findOne.mockResolvedValue(null);
    mockReq = { params: { id: "99" } };

    await controller.one(mockReq, mockRes);

    expect(mockRes.status).toHaveBeenCalledWith(404);
    expect(mockRes.json).toHaveBeenCalledWith({ message: "Applicant not found" });
  });

  /**
   * Test 4: 'signUp' returns 400 when required fields are missing
   */
  test("signUp() returns 400 if missing required fields", async () => {
    mockReq = { body: { email: "test@example.com" } }; // missing password, firstName, lastName

    await controller.signUp(mockReq, mockRes);

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith(
      expect.objectContaining({ message: "All fields are required" })
    );
  });

  /**
   * Test 5: 'signUp' returns 400 if email already exists
   */
  test("signUp() returns 400 if email is already in use", async () => {
    mockRepo.findOne.mockResolvedValue({ id: 1, email: "test@example.com" });
    mockReq = {
      body: {
        email: "test@example.com",
        password: "password123",
        firstName: "Test",
        lastName: "User",
      },
    };

    await controller.signUp(mockReq, mockRes);

    expect(mockRepo.findOne).toHaveBeenCalledWith({ where: { email: "test@example.com" } });
    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({ message: "Email already in use" });
  });

  /**
   * Test 6: 'signIn' returns token and user data on successful authentication
   */
  test("signIn() returns token and user data on successful login", async () => {
    const joinDate = new Date("2023-01-01T00:00:00Z");
    const applicant = {
      id: 1,
      email: "test@example.com",
      password: "password123",
      firstName: "Test",
      lastName: "User",
      joinDate,
    };
    mockRepo.findOne.mockResolvedValue(applicant);

    mockReq = {
      body: { email: "test@example.com", password: "password123" },
    };

    await controller.signIn(mockReq, mockRes);

    expect(mockRes.json).toHaveBeenCalledWith(
      expect.objectContaining({
        token: "generated-jwt-token",
        user: expect.objectContaining({
          id: 1,
          firstName: "Test",
          lastName: "User",
          email: "test@example.com",
          joinDate: joinDate.toISOString(),
        }),
        debug: { authSuccessful: true },
      })
    );
  });
});
