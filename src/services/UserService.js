
class UserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async getAllUsers() {
        return await this.userRepository.findAll();
    }

    async createUser({ name, email }) {
        const cleanName = typeof name === "string" ? name.trim() : "";
        const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

        if (!cleanName || !cleanEmail) {
            const error = new Error("Name and email are required");
            error.statusCode = 400;
            throw error;
        }

        const existingUser = await this.userRepository.findByEmail(cleanEmail);

        if (existingUser) {
            const error = new Error("Email already exists");
            error.statusCode = 409;
            throw error;
        }

        return await this.userRepository.create({
            name: cleanName,
            email: cleanEmail
        });
    }
}

module.exports = UserService;
