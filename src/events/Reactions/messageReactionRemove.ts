import { Events } from 'discord.js'
import { createEvent } from '@/builders/EventBuilder'
import { handleVanityReaction } from '@/modules/Core/community/vanity-roles/interaction'

export default createEvent(Events.MessageReactionRemove, {
  execute: async ({ args: [reaction, user], client }) => {
    await handleVanityReaction(reaction, user, false, client)
  }
})
