import {redirect} from 'next/navigation'
import {requireChatGPTUser} from '../chatgpt-auth'
export const dynamic='force-dynamic'
export default async function Editor(){await requireChatGPTUser('/studio');redirect('/Studio/index.html')}
