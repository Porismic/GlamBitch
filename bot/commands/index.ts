import { Client, REST, Routes } from "discord.js";
import { ExtendedClient, SlashCommand } from "../types";
import { basicCommands } from "./basic";
import { moderationCommands } from "./moderation";
import { funCommands } from "./fun";
import { utilityCommands } from "./utility";
import { giveawayCommands } from "./giveaway";
import { levelCommands } from "./levels";
import { messageCommands } from "./messages";
import { configCommands } from "./config";
import { logger } from "../utils/logger";

export async function loadCommands(client: Client): Promise<void> {
  const extendedClient = client as ExtendedClient;

  const allCommands: SlashCommand[] = [
    ...basicCommands,
    ...moderationCommands,
    ...funCommands,
    ...utilityCommands,
    ...giveawayCommands,
    ...levelCommands,
    ...messageCommands,
    ...configCommands,
  ];

  for (const command of allCommands) {
    extendedClient.commands.set(command.data.name, command);
  }

  const token = process.env.DISCORD_TOKEN;
  const clientId = process.env.DISCORD_CLIENT_ID;

  if (!token || !clientId) {
    logger.warn("DISCORD_TOKEN or DISCORD_CLIENT_ID not set, skipping command registration");
    return;
  }

  const rest = new REST().setToken(token);

  try {
    logger.info(`Registering ${allCommands.length} slash commands...`);
    await rest.put(
      Routes.applicationCommands(clientId),
      { body: allCommands.map(cmd => cmd.data.toJSON()) }
    );
    logger.success(`Successfully registered ${allCommands.length} slash commands`);
  } catch (error) {
    logger.error("Error registering commands:", error);
  }
}
