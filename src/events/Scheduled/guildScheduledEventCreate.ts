import { Events } from 'discord.js'
import { createEvent } from '@/builders/EventBuilder'
import { handleDiscordEventChange } from '@/modules/Core/community/events-calendar/timer'

export default createEvent(Events.GuildScheduledEventCreate, {
  execute: async ({ args: [event] }) => {
    await handleDiscordEventChange(event)
  }
})
