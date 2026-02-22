import { BasePlugin, PluginManifest, PluginTool } from "@phantasy/core";

export class UwalletUsolanaPlugin extends BasePlugin {
  readonly name = "wallet-solana";
  readonly version = "1.0.0";

  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: "wallet-solana plugin for Phantasy",
      author: "Phantasy",
      license: "BUSL-1.1",
      repository: "https://github.com/phantasy-bot/plugin-wallet-solana",
    };
  }

  getTools(): PluginTool[] {
    return [];
  }

  async initialize(): Promise<void> {
    console.log("[UwalletUsolanaPlugin] Initialized");
  }
}

export default UwalletUsolanaPlugin;
