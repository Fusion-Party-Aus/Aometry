import { Events } from 'discord.js'
import { createEvent } from '@/builders/EventBuilder'
import { handleGuildJoin } from '@/modules/Core/community/role-police/interaction'

export default createEvent(Events.GuildMemberAdd, {
  execute: async ({ args: [member], client }) => {
    await handleGuildJoin(member, client)
  }
})
