import { Client } from "discord.js";
import { setupReadyEvent } from "./ready";
import { setupInteractionCreateEvent } from "./interactionCreate";
import { setupMessageCreateEvent } from "./messageCreate";
import { setupButtonInteractionEvent } from "./buttonInteraction";
import { setupGuildMemberUpdateEvent } from "./guildMemberUpdate";

export function setupEvents(client: Client): void {
  setupReadyEvent(client);
  setupInteractionCreateEvent(client);
  setupMessageCreateEvent(client);
  setupButtonInteractionEvent(client);
  setupGuildMemberUpdateEvent(client);
}
