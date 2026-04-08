import { describe, expect, test } from "vitest"
import { getClientConfiguration, VALID_CLIENTS } from "../clients"
import {
	copilotCliHttpCommand,
	copilotCliStdioCommand,
} from "../command-templates"

describe("copilotCliStdioCommand", () => {
	test("should generate correct STDIO command args", () => {
		const result = copilotCliStdioCommand("test-server", "npx", [
			"-y",
			"@smithery/cli@latest",
			"run",
			"test-server",
		])

		expect(result).toEqual([
			"mcp",
			"add",
			"--transport",
			"stdio",
			"test-server",
			"--",
			"npx",
			"-y",
			"@smithery/cli@latest",
			"run",
			"test-server",
		])
	})

	test("should handle empty args array", () => {
		const result = copilotCliStdioCommand("my-server", "my-cmd", [])

		expect(result).toEqual([
			"mcp",
			"add",
			"--transport",
			"stdio",
			"my-server",
			"--",
			"my-cmd",
		])
	})
})

describe("copilotCliHttpCommand", () => {
	test("should generate correct HTTP command args", () => {
		const result = copilotCliHttpCommand(
			"test-server",
			"https://server.smithery.ai/@test/server/mcp",
		)

		expect(result).toEqual([
			"mcp",
			"add",
			"--transport",
			"http",
			"test-server",
			"https://server.smithery.ai/@test/server/mcp",
		])
	})
})

describe("copilot client registration", () => {
	test("should be in VALID_CLIENTS list", () => {
		expect(VALID_CLIENTS).toContain("github-copilot")
	})

	test("should return correct configuration", () => {
		const config = getClientConfiguration("github-copilot")

		expect(config.label).toBe("Copilot CLI")
		expect(config.install.method).toBe("command")
		if (config.install.method === "command") {
			expect(config.install.command).toBe("copilot")
			expect(config.install.templates.stdio).toBeDefined()
			expect(config.install.templates.http).toBeDefined()
		}
		expect(config.transports.stdio).toBeDefined()
		expect(config.transports.http?.supportsOAuth).toBe(true)
	})

	test("should throw for unknown client", () => {
		expect(() => getClientConfiguration("nonexistent")).toThrow(
			"Unknown client",
		)
	})
})
