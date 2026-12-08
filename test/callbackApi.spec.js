import expect from 'expect.js'
import Backend from '../lib/index.js'

// i18next >= 26.7: a declared calling convention, also for the wrapped backend
describe('multiload backend adapter with i18next 26.7', () => {
  it('declares the callback form', () => {
    expect(Backend.callbackApi).to.be(true)
  })

  it("follows the wrapped backend's callbackApi instead of its number of parameters", async () => {
    const created = []
    const wrapped = {
      init () {},
      callbackApi: false,
      readMulti: (languages, namespaces, unused) => Promise.resolve({ en: { translation: { from: 'promise' } } }),
      create: (languages, namespace, key, fallbackValue, options) => {
        created.push(options.isUpdate)
        return Promise.resolve()
      }
    }
    const backend = new Backend({}, { backend: wrapped })
    const data = await new Promise((resolve, reject) =>
      backend.read('en', 'translation', (err, d) => (err ? reject(err) : resolve(d))))
    expect(data).to.eql({ from: 'promise' })
    backend.create(['en'], 'translation', 'key', 'value', () => {}, { isUpdate: true })
    expect(created).to.eql([true])
  })

  const multiData = { en: { common: { hello: 'Hello' }, home: { title: 'Home' } } }

  const readBoth = (backend, calls) => {
    backend.read('en', 'common', (err, data) => {
      calls.push(['common', err, data])
      throw new Error('callback failed')
    })
    backend.read('en', 'home', (err, data) => {
      calls.push(['home', err, data])
    })
  }

  it('calls each callback once when one of them throws', () => {
    const wrapped = { init () {}, callbackApi: false, readMulti: () => multiData }
    const backend = new Backend({}, { backend: wrapped })
    const calls = []
    readBoth(backend, calls)
    expect(() => backend.load()).to.throwError(/callback failed/)
    expect(calls).to.eql([
      ['common', null, { hello: 'Hello' }],
      ['home', null, { title: 'Home' }]
    ])
  })

  it('calls each callback once when one of them throws, also for a promise', async () => {
    const wrapped = { init () {}, callbackApi: false, readMulti: () => Promise.resolve(multiData) }
    const backend = new Backend({}, { backend: wrapped })
    const calls = []
    const rejected = new Promise((resolve) => process.once('unhandledRejection', resolve))
    readBoth(backend, calls)
    backend.load()
    const reason = await rejected
    expect(reason.message).to.be('callback failed')
    expect(calls).to.eql([
      ['common', null, { hello: 'Hello' }],
      ['home', null, { title: 'Home' }]
    ])
  })
})
