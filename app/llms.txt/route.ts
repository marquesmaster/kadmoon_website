import { llmsHeaders, llmsIndex } from '@/lib/llms';

export const dynamic = 'force-static';

/** Short map of the site for AI assistants (llms.txt convention). */
export function GET() {
  return new Response(llmsIndex(), { headers: llmsHeaders });
}
