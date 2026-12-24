import { env } from 'cloudflare:workers';
import { getChatGPTUser } from '../../../chatgpt-auth';
import { studyApi } from '../../../../lib/htoj.mjs';
export const dynamic='force-dynamic';
export async function GET(request:Request){
 const user=await getChatGPTUser()
 return studyApi(request,env.DB,user?.userId,env.BUCKET)
}
export async function POST(request:Request){ return GET(request) }
