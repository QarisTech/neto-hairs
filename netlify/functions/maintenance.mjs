import {createClient} from '@libsql/client/web';
import {createCommerce} from '../../commerce/core.mjs';
import {ensureContentSchema} from '../../commerce/content.mjs';
import {runtimeSettings} from './api.mjs';
import seed from '../../commerce/seed.json' with {type:'json'};
export default async function(){const env=runtimeSettings();if(!env.LIBSQL_DATABASE_URL||!env.LIBSQL_AUTH_TOKEN)return new Response('Database not configured',{status:503});const db=createClient({url:env.LIBSQL_DATABASE_URL,authToken:env.LIBSQL_AUTH_TOKEN});try{await ensureContentSchema(db,seed);const service=createCommerce({db,env,seed});await service.maintenance();const sent=await service.flushNotifications(10);return Response.json({ok:true,sent})}catch{console.error('Neto scheduled maintenance failed');return Response.json({ok:false},{status:503})}finally{db.close()}}
export const config={schedule:'0 * * * *'};
