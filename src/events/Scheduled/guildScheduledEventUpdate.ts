import { Events } from 'discord.js'
import { createEvent } from '@/builders/EventBuilder'
import { handleDiscordEventChange } from '@/modules/Core/community/events-calendar/timer'

export default createEvent(Events.GuildScheduledEventUpdate, {
  execute: async ({ args: [, newEvent] }) => {
    await handleDiscordEventChange(newEvent)
  }
})
