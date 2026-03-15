import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class WalletSolanaPlugin extends BasePlugin {
  name = "wallet-solana";
  version = "2.0.0";
  description = "Solana wallet provider plugin for Phantasy.";

  protected displayName = "Wallet Solana";
  protected category = "finance";
  protected tags = ["wallet","solana","payments","finance"];
  protected permissions = ["internet"];
  protected workspace = "business" as const;
  protected extensionKind = "integration" as const;
  protected adminSurface =   {
    "tabId": "wallet-solana",
    "label": "Wallet Solana",
    "section": "business",
    "workspace": "business",
    "kind": "generic",
    "keywords": [
      "wallet",
      "solana",
      "payments",
      "finance"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default WalletSolanaPlugin;
