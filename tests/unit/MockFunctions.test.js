
describe("Jest Mock Functions", () => {

    test("should mock a function and check if it was called", () => {
        const mockFunction = jest.fn();

        mockFunction();

        expect(mockFunction).toHaveBeenCalled();
        expect(mockFunction).toHaveBeenCalledTimes(1);
    });

    test("should return a mocked value", () => {
        const mockFunction = jest.fn();

        mockFunction.mockReturnValue("Hello Mohsin");

        const result = mockFunction();

        expect(result).toBe("Hello Mohsin");
    });

    test("should mock function with arguments", () => {
        const mockFunction = jest.fn();

        mockFunction("Mohsin", "Choudhary");

        expect(mockFunction).toHaveBeenCalledWith(
            "Mohsin",
            "Choudhary"
        );
    });

    test("should mock an asynchronous function", async () => {
        const mockFunction = jest.fn();

        mockFunction.mockResolvedValue("Success");

        const result = await mockFunction();

        expect(result).toBe("Success");
    });

});

