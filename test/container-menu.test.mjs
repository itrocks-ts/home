import { config }   from '@itrocks/config'
import assert       from 'node:assert/strict'
import { test }     from 'node:test'
import { showMenu } from '../cjs/show-menu.js'

test('The navigation shows for authenticated users and public apps', () => {
	const authenticated = { session: { user: { login: 'tester' } } }
	const guest         = { session: {} }
	const visible       = showMenu()

	assert.equal(visible.call(guest), false)
	assert.equal(visible.call(authenticated), true)

	config.access = { free: ['/home'] }
	assert.equal(visible.call(guest), false)

	config.access = { free: '*' }
	assert.equal(visible.call(guest), true)
})
