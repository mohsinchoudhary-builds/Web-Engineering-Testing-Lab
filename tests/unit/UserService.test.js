
const UserService = require("../../src/services/UserService");

describe("UserService Unit Tests", () => {
    let userRepository;
    let userService;

    beforeEach(() => {
        userRepository = {
            findAll: jest.fn(),
            findByEmail: jest.fn(),
            create: jest.fn()
        };

        userService = new UserService(userRepository);
    });

    test("should return all users", async () => {
        const users = [
            { id: 1, name: "Ali", email: "ali@gmail.com" }
        ];

        userRepository.findAll.mockResolvedValue(users);

        const result = await userService.getAllUsers();

        expect(result).toEqual(users);
        expect(userRepository.findAll).toHaveBeenCalledTimes(1);
    });

    test("should create a new user", async () => {
        const newUser = {
            id: 2,
            name: "Mohsin",
            email: "mohsin@gmail.com"
        };

        userRepository.findByEmail.mockResolvedValue(null);
        userRepository.create.mockResolvedValue(newUser);

        const result = await userService.createUser({
            name: "Mohsin",
            email: "MOHSIN@GMAIL.COM"
        });

        expect(result).toEqual(newUser);
        expect(userRepository.create).toHaveBeenCalledWith({
            name: "Mohsin",
            email: "mohsin@gmail.com"
        });
    });

    test("should throw error if name or email is missing", async () => {
        await expect(
            userService.createUser({
                name: "",
                email: "test@gmail.com"
            })
        ).rejects.toThrow("Name and email are required");
    });

    test("should throw error if email already exists", async () => {
        userRepository.findByEmail.mockResolvedValue({
            id: 1,
            name: "Ali",
            email: "ali@gmail.com"
        });

        await expect(
            userService.createUser({
                name: "Mohsin",
                email: "ali@gmail.com"
            })
        ).rejects.toThrow("Email already exists");
    });
});
