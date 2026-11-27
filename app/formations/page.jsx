import Link from 'next/link'
import {formations} from './catalogue'
export const metadata={title:'Formations pour les entreprises du BTP'}
export default function Catalogue(){return <section><h1>Formations BTP</h1><div className="grid">{formations.map(f=><article key={f.slug}><h2>{f.title}</h2><p>{f.description}</p><Link href={'/formations/'+f.slug}>Voir le parcours</Link></article>)}</div></section>}