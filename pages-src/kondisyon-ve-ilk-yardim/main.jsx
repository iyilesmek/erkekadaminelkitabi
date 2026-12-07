/**
 * Kondisyon & İlk Yardım — bağımsız site girişi.
 *
 * Kendi içeriğini ve kendi meta verisini yükler; başka sitelerin verisi
 * bu pakete girmez.
 */
import { mountModule } from '../../src/standalone.jsx'
import content from '../../src/data/content/deep/kondisyon/index.js'
import meta from './meta.json'

mountModule({ module: meta, content })
