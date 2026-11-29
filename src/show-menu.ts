import { config } from '@itrocks/config'

export function showMenu()
{
	return function(this: { session?: { user?: unknown } })
	{
		return Boolean(this.session?.user) || (config.access?.free === '*')
	}
}
