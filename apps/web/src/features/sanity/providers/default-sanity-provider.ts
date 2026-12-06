import { createClient } from 'next-sanity';

import type { SanityProviderInterface } from '../interfaces/sanity-provider-interface';
import type { SanityClientModel } from '../models/sanity-client-model';
import type { SanityQueriesModel } from '../models/sanity-queries-model';

type QueryResult<Q extends string> = Q extends keyof SanityQueriesModel
  ? SanityQueriesModel[Q]
  : unknown;

export class DefaultSanityProvider implements SanityProviderInterface {
  private readonly client: SanityClientModel;

  constructor() {
    this.client = createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_STUDIO_PROJECT_ID,
      dataset: process.env.NEXT_PUBLIC_SANITY_STUDIO_DATASET,
      apiVersion: '2026-04-22',
      token: process.env.SANITY_API_KEY,
      useCdn: false,
    });
  }

  // The result type is named here rather than inferred from the client:
  // next-sanity ships its own copy of @sanity/client, which the generated
  // query types in sanity.types.ts do not reach.
  public async fetch<Q extends string>(
    query: Q,
    params: Record<string, unknown> = {},
  ): Promise<QueryResult<Q>> {
    return this.client.fetch<QueryResult<Q>>(query, params);
  }
}
