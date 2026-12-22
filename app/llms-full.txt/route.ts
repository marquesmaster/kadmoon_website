import { llmsFull, llmsHeaders } from '@/lib/llms';

export const dynamic = 'force-static';

/** Complete text reference of the site for AI assistants. */
export function GET() {
  return new Response(llmsFull(), { headers: llmsHeaders });
}
