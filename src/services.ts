// Code generated for API Clients. DO NOT EDIT.

import { Wretcher } from 'wretch';

import * as datatypes from './datatypes';
import * as util from './util';

/**
 * Abuse Reports allow you to submit take-down requests for URLs hosted by
 ngrok that violate ngrok's terms of service.
 */
export class AbuseReports {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>abuseReports</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Creates a new abuse report which will be reviewed by the ngrok abuse system and response team. This API is only available to authorized accounts. Contact abuse@ngrok.com to request access
   */
  public create(
    arg: datatypes.AbuseReportCreate
  ): Promise<datatypes.AbuseReport> {
    return this.httpClient
      .url(`/abuse_reports`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Get the detailed status of abuse report by ID.
   */
  public get(id): Promise<datatypes.AbuseReport> {
    return this.httpClient
      .url(`/abuse_reports/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * Access tokens are scoped bearer credentials for the ngrok agent, the ngrok
 API, and the ngrok MCP server. A token acts as its owner, a user or a
 service user, and can use only its scopes, and only while the owner's
 current role still grants them. The token value is returned only when it
 is created; store it securely.
 */
export class PersonalAccessTokens {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>personalAccessTokens</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new access token. The token value is returned only in this response and can't be retrieved later. If you lose it, create a new token.
   */
  public create(
    arg: datatypes.PersonalAccessTokenCreate
  ): Promise<datatypes.PersonalAccessToken> {
    return this.httpClient
      .url(`/access_tokens`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an access token by ID. The token stops working within about two minutes and disappears from Get/List, but is not permanently removed -- it may be restored by an ngrok operator as part of a support request. Agents that connected with the token disconnect when it stops working, and they cannot reconnect with it.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/access_tokens/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Revoke an access token by ID. The token stops working within about two minutes. Unlike Delete, a revoked token remains visible in Get/List responses. Agents that connected with the token disconnect when it stops working, and they cannot reconnect with it.
   */
  public revoke(id): Promise<void> {
    return this.httpClient
      .url(`/access_tokens/${id}/revoke`)
      .post('{}')
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get an access token by ID.
   */
  public get(id): Promise<datatypes.PersonalAccessToken> {
    return this.httpClient
      .url(`/access_tokens/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all access tokens for this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.PersonalAccessToken>> {
    const array: Array<datatypes.PersonalAccessToken> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.PersonalAccessTokenList> {
    return this.httpClient
      .url(`/access_tokens`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.PersonalAccessToken[] = pagedList.tokens;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update the description, scopes, or acl of an access token by ID.
   */
  public update(
    arg: datatypes.PersonalAccessTokenUpdate
  ): Promise<datatypes.PersonalAccessToken> {
    return this.httpClient
      .url(`/access_tokens/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

export class AgentIngresses {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>agentIngresses</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new Agent Ingress. The ngrok agent can be configured to connect to ngrok via the new set of addresses on the returned Agent Ingress.
   */
  public create(
    arg: datatypes.AgentIngressCreate
  ): Promise<datatypes.AgentIngress> {
    return this.httpClient
      .url(`/agent_ingresses`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an Agent Ingress by ID
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/agent_ingresses/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get the details of an Agent Ingress by ID.
   */
  public get(id): Promise<datatypes.AgentIngress> {
    return this.httpClient
      .url(`/agent_ingresses/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all Agent Ingresses owned by this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.AgentIngress>> {
    const array: Array<datatypes.AgentIngress> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.AgentIngressList> {
    return this.httpClient
      .url(`/agent_ingresses`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.AgentIngress[] = pagedList.ingresses;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of an Agent Ingress by ID.
   */
  public update(
    arg: datatypes.AgentIngressUpdate
  ): Promise<datatypes.AgentIngress> {
    return this.httpClient
      .url(`/agent_ingresses/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * API Keys are used to authenticate to the [ngrok
 API](https://ngrok.com/docs/api#authentication). You may use the API itself
 to provision and manage API Keys but you'll need to provision your first API
 key from the [API Keys page](https://dashboard.ngrok.com/api-keys) on your
 ngrok.com dashboard.
 */
export class APIKeys {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>apiKeys</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new API key. The generated API key can be used to authenticate to the ngrok API.
   */
  public create(arg: datatypes.APIKeyCreate): Promise<datatypes.APIKey> {
    return this.httpClient
      .url(`/api_keys`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an API key by ID
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/api_keys/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get the details of an API key by ID.
   */
  public get(id): Promise<datatypes.APIKey> {
    return this.httpClient
      .url(`/api_keys/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all API keys owned by this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.APIKey>> {
    const array: Array<datatypes.APIKey> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.APIKeyList> {
    return this.httpClient
      .url(`/api_keys`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.APIKey[] = pagedList.keys;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of an API key by ID.
   */
  public update(arg: datatypes.APIKeyUpdate): Promise<datatypes.APIKey> {
    return this.httpClient
      .url(`/api_keys/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

export class ApplicationSessions {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>applicationSessions</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Get an application session by ID.
   */
  public get(id): Promise<datatypes.ApplicationSession> {
    return this.httpClient
      .url(`/app/sessions/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an application session by ID.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/app/sessions/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * List all application sessions for this account.
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.ApplicationSession>> {
    const array: Array<datatypes.ApplicationSession> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.Paging
  ): Promise<datatypes.ApplicationSessionList> {
    return this.httpClient
      .url(`/app/sessions`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.ApplicationSession[] =
        pagedList.applicationSessions;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
}

export class ApplicationUsers {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>applicationUsers</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Get an application user by ID.
   */
  public get(id): Promise<datatypes.ApplicationUser> {
    return this.httpClient
      .url(`/app/users/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an application user by ID.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/app/users/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * List all application users for this account.
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.ApplicationUser>> {
    const array: Array<datatypes.ApplicationUser> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.Paging
  ): Promise<datatypes.ApplicationUserList> {
    return this.httpClient
      .url(`/app/users`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.ApplicationUser[] = pagedList.applicationUsers;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
}

/**
 * Tunnel Sessions represent instances of ngrok agents or SSH reverse tunnel
 sessions that are running and connected to the ngrok service. Each tunnel
 session can include one or more Tunnels.
 */
export class TunnelSessions {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tunnelSessions</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * List all online tunnel sessions running on this account.
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.TunnelSession>> {
    const array: Array<datatypes.TunnelSession> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.TunnelSessionList> {
    return this.httpClient
      .url(`/tunnel_sessions`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.TunnelSession[] = pagedList.tunnelSessions;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Get the detailed status of a tunnel session by ID
   */
  public get(id): Promise<datatypes.TunnelSession> {
    return this.httpClient
      .url(`/tunnel_sessions/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Issues a command instructing the ngrok agent to restart. The agent restarts itself by calling exec() on platforms that support it. This operation is notably not supported on Windows. When an agent restarts, it reconnects with a new tunnel session ID.
   */
  public restart(id): Promise<void> {
    return this.httpClient
      .url(`/tunnel_sessions/${id}/restart`)
      .post('{}')
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Issues a command instructing the ngrok agent that started this tunnel session to exit.
   */
  public stop(id): Promise<void> {
    return this.httpClient
      .url(`/tunnel_sessions/${id}/stop`)
      .post('{}')
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Issues a command instructing the ngrok agent to update itself to the latest version. After this call completes successfully, the ngrok agent will be in the update process. A caller should wait some amount of time to allow the update to complete (at least 10 seconds) before making a call to the Restart endpoint to request that the agent restart itself to start using the new code. This call will never update an ngrok agent to a new major version which could cause breaking compatibility issues. If you wish to update to a new major version, that must be done manually. Still, please be aware that updating your ngrok agent could break your integration. This call will fail in any of the following circumstances: there is no update available the ngrok agent's configuration disabled update checks the agent is currently in process of updating the agent has already successfully updated but has not yet been restarted
   */
  public update(arg: datatypes.TunnelSessionsUpdate): Promise<void> {
    return this.httpClient
      .url(`/tunnel_sessions/${arg.id}/update`)
      .post(util.serializeArgument(arg))
      .res()
      .then(f => f, util.onRejected);
  }
}

/**
 * A Failover backend defines failover behavior within a list of referenced
 backends. Traffic is sent to the first backend in the list. If that backend
 is offline or no connection can be established, ngrok attempts to connect to
 the next backend in the list until one is successful.
 */
export class FailoverBackends {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>failoverBackends</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new Failover backend
   */
  public create(
    arg: datatypes.FailoverBackendCreate
  ): Promise<datatypes.FailoverBackend> {
    return this.httpClient
      .url(`/backends/failover`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a Failover backend by ID.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/backends/failover/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about a Failover backend by ID
   */
  public get(id): Promise<datatypes.FailoverBackend> {
    return this.httpClient
      .url(`/backends/failover/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all Failover backends on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.FailoverBackend>> {
    const array: Array<datatypes.FailoverBackend> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.Paging
  ): Promise<datatypes.FailoverBackendList> {
    return this.httpClient
      .url(`/backends/failover`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.FailoverBackend[] = pagedList.backends;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update Failover backend by ID
   */
  public update(
    arg: datatypes.FailoverBackendUpdate
  ): Promise<datatypes.FailoverBackend> {
    return this.httpClient
      .url(`/backends/failover/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

export class HTTPResponseBackends {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>httpResponseBackends</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public create(
    arg: datatypes.HTTPResponseBackendCreate
  ): Promise<datatypes.HTTPResponseBackend> {
    return this.httpClient
      .url(`/backends/http_response`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/backends/http_response/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.HTTPResponseBackend> {
    return this.httpClient
      .url(`/backends/http_response/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.HTTPResponseBackend>> {
    const array: Array<datatypes.HTTPResponseBackend> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.Paging
  ): Promise<datatypes.HTTPResponseBackendList> {
    return this.httpClient
      .url(`/backends/http_response`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.HTTPResponseBackend[] = pagedList.backends;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  public update(
    arg: datatypes.HTTPResponseBackendUpdate
  ): Promise<datatypes.HTTPResponseBackend> {
    return this.httpClient
      .url(`/backends/http_response/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * A static backend sends traffic to a TCP address (hostname and port) that
 is reachable on the public internet.
 */
export class StaticBackends {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>staticBackends</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new static backend
   */
  public create(
    arg: datatypes.StaticBackendCreate
  ): Promise<datatypes.StaticBackend> {
    return this.httpClient
      .url(`/backends/static`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a static backend by ID.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/backends/static/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about a static backend by ID
   */
  public get(id): Promise<datatypes.StaticBackend> {
    return this.httpClient
      .url(`/backends/static/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all static backends on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.StaticBackend>> {
    const array: Array<datatypes.StaticBackend> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.Paging
  ): Promise<datatypes.StaticBackendList> {
    return this.httpClient
      .url(`/backends/static`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.StaticBackend[] = pagedList.backends;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update static backend by ID
   */
  public update(
    arg: datatypes.StaticBackendUpdate
  ): Promise<datatypes.StaticBackend> {
    return this.httpClient
      .url(`/backends/static/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * A Tunnel Group Backend balances traffic among all online tunnels that match
 a label selector.
 */
export class TunnelGroupBackends {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tunnelGroupBackends</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new TunnelGroup backend
   */
  public create(
    arg: datatypes.TunnelGroupBackendCreate
  ): Promise<datatypes.TunnelGroupBackend> {
    return this.httpClient
      .url(`/backends/tunnel_group`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a TunnelGroup backend by ID.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/backends/tunnel_group/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about a TunnelGroup backend by ID
   */
  public get(id): Promise<datatypes.TunnelGroupBackend> {
    return this.httpClient
      .url(`/backends/tunnel_group/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all TunnelGroup backends on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.TunnelGroupBackend>> {
    const array: Array<datatypes.TunnelGroupBackend> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.Paging
  ): Promise<datatypes.TunnelGroupBackendList> {
    return this.httpClient
      .url(`/backends/tunnel_group`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.TunnelGroupBackend[] = pagedList.backends;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update TunnelGroup backend by ID
   */
  public update(
    arg: datatypes.TunnelGroupBackendUpdate
  ): Promise<datatypes.TunnelGroupBackend> {
    return this.httpClient
      .url(`/backends/tunnel_group/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * A Weighted Backend balances traffic among the referenced backends. Traffic
 is assigned proportionally to each based on its weight. The percentage of
 traffic is calculated by dividing a backend's weight by the sum of all
 weights.
 */
export class WeightedBackends {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>weightedBackends</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new Weighted backend
   */
  public create(
    arg: datatypes.WeightedBackendCreate
  ): Promise<datatypes.WeightedBackend> {
    return this.httpClient
      .url(`/backends/weighted`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a Weighted backend by ID.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/backends/weighted/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about a Weighted backend by ID
   */
  public get(id): Promise<datatypes.WeightedBackend> {
    return this.httpClient
      .url(`/backends/weighted/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all Weighted backends on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.WeightedBackend>> {
    const array: Array<datatypes.WeightedBackend> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.Paging
  ): Promise<datatypes.WeightedBackendList> {
    return this.httpClient
      .url(`/backends/weighted`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.WeightedBackend[] = pagedList.backends;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update Weighted backend by ID
   */
  public update(
    arg: datatypes.WeightedBackendUpdate
  ): Promise<datatypes.WeightedBackend> {
    return this.httpClient
      .url(`/backends/weighted/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

export class BotUsers {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>botUsers</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new bot user
   */
  public create(arg: datatypes.BotUserCreate): Promise<datatypes.BotUser> {
    return this.httpClient
      .url(`/bot_users`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a bot user by ID
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/bot_users/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get the details of a Bot User by ID.
   */
  public get(id): Promise<datatypes.BotUser> {
    return this.httpClient
      .url(`/bot_users/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all bot users in this account.
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.BotUser>> {
    const array: Array<datatypes.BotUser> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(arg: datatypes.Paging): Promise<datatypes.BotUserList> {
    return this.httpClient
      .url(`/bot_users`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.BotUser[] = pagedList.botUsers;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of a bot user by ID.
   */
  public update(arg: datatypes.BotUserUpdate): Promise<datatypes.BotUser> {
    return this.httpClient
      .url(`/bot_users/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * Certificate Authorities are x509 certificates that are used to sign other
 x509 certificates. Attach a Certificate Authority to the Mutual TLS module
 to verify that the TLS certificate presented by a client has been signed by
 this CA. Certificate Authorities  are used only for mTLS validation only and
 thus a private key is not included in the resource.
 */
export class CertificateAuthorities {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>certificateAuthorities</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Upload a new Certificate Authority
   */
  public create(
    arg: datatypes.CertificateAuthorityCreate
  ): Promise<datatypes.CertificateAuthority> {
    return this.httpClient
      .url(`/certificate_authorities`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a Certificate Authority
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/certificate_authorities/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about a certificate authority
   */
  public get(id): Promise<datatypes.CertificateAuthority> {
    return this.httpClient
      .url(`/certificate_authorities/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all Certificate Authority on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.CertificateAuthority>> {
    const array: Array<datatypes.CertificateAuthority> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.CertificateAuthorityList> {
    return this.httpClient
      .url(`/certificate_authorities`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.CertificateAuthority[] =
        pagedList.certificateAuthorities;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of a Certificate Authority by ID
   */
  public update(
    arg: datatypes.CertificateAuthorityUpdate
  ): Promise<datatypes.CertificateAuthority> {
    return this.httpClient
      .url(`/certificate_authorities/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * Tunnel Credentials are ngrok agent authtokens. They authorize the ngrok
 agent to connect the ngrok service as your account. They are installed with
 the `ngrok config add-authtoken` command or by specifying it in the `ngrok.yml`
 configuration file with the `authtoken` property.
 */
export class Credentials {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>credentials</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new tunnel authtoken credential. This authtoken credential can be used to start a new tunnel session. The response to this API call is the only time the generated token is available. If you need it for future use, you must save it securely yourself.
   */
  public create(
    arg: datatypes.CredentialCreate
  ): Promise<datatypes.Credential> {
    return this.httpClient
      .url(`/credentials`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a tunnel authtoken credential by ID
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/credentials/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about a tunnel authtoken credential
   */
  public get(id): Promise<datatypes.Credential> {
    return this.httpClient
      .url(`/credentials/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all tunnel authtoken credentials on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.Credential>> {
    const array: Array<datatypes.Credential> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.CredentialList> {
    return this.httpClient
      .url(`/credentials`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.Credential[] = pagedList.credentials;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of an tunnel authtoken credential by ID
   */
  public update(
    arg: datatypes.CredentialUpdate
  ): Promise<datatypes.Credential> {
    return this.httpClient
      .url(`/credentials/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

export class EdgesHTTPSRoutes {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgesHttpsRoutes</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create an HTTPS Edge Route
   */
  public create(
    arg: datatypes.HTTPSEdgeRouteCreate
  ): Promise<datatypes.HTTPSEdgeRoute> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Get an HTTPS Edge Route by ID
   */
  public get(arg: datatypes.EdgeRouteItem): Promise<datatypes.HTTPSEdgeRoute> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Updates an HTTPS Edge Route by ID. If a module is not specified in the update, it will not be modified. However, each module configuration that is specified will completely replace the existing value. There is no way to delete an existing module via this API, instead use the delete module API.
   */
  public update(
    arg: datatypes.HTTPSEdgeRouteUpdate
  ): Promise<datatypes.HTTPSEdgeRoute> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an HTTPS Edge Route by ID
   */
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgesHTTPS {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgesHttps</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create an HTTPS Edge
   */
  public create(arg: datatypes.HTTPSEdgeCreate): Promise<datatypes.HTTPSEdge> {
    return this.httpClient
      .url(`/edges/https`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Get an HTTPS Edge by ID
   */
  public get(id): Promise<datatypes.HTTPSEdge> {
    return this.httpClient
      .url(`/edges/https/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Returns a list of all HTTPS Edges on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.HTTPSEdge>> {
    const array: Array<datatypes.HTTPSEdge> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(arg: datatypes.Paging): Promise<datatypes.HTTPSEdgeList> {
    return this.httpClient
      .url(`/edges/https`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.HTTPSEdge[] = pagedList.httpsEdges;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Updates an HTTPS Edge by ID. If a module is not specified in the update, it will not be modified. However, each module configuration that is specified will completely replace the existing value. There is no way to delete an existing module via this API, instead use the delete module API.
   */
  public update(arg: datatypes.HTTPSEdgeUpdate): Promise<datatypes.HTTPSEdge> {
    return this.httpClient
      .url(`/edges/https/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an HTTPS Edge by ID
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class HTTPSEdgeMutualTLSModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>httpsEdgeMutualTlsModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeMutualTLSReplace
  ): Promise<datatypes.EndpointMutualTLS> {
    return this.httpClient
      .url(`/edges/https/${arg.id}/mutual_tls`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.EndpointMutualTLS> {
    return this.httpClient
      .url(`/edges/https/${id}/mutual_tls`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${id}/mutual_tls`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class HTTPSEdgeTLSTerminationModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>httpsEdgeTlsTerminationModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeTLSTerminationAtEdgeReplace
  ): Promise<datatypes.EndpointTLSTermination> {
    return this.httpClient
      .url(`/edges/https/${arg.id}/tls_termination`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.EndpointTLSTermination> {
    return this.httpClient
      .url(`/edges/https/${id}/tls_termination`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${id}/tls_termination`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteBackendModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteBackendModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteBackendReplace
  ): Promise<datatypes.EndpointBackend> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/backend`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(arg: datatypes.EdgeRouteItem): Promise<datatypes.EndpointBackend> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/backend`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/backend`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteIPRestrictionModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteIpRestrictionModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteIPRestrictionReplace
  ): Promise<datatypes.EndpointIPPolicy> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/ip_restriction`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(
    arg: datatypes.EdgeRouteItem
  ): Promise<datatypes.EndpointIPPolicy> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/ip_restriction`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/ip_restriction`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteRequestHeadersModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteRequestHeadersModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteRequestHeadersReplace
  ): Promise<datatypes.EndpointRequestHeaders> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/request_headers`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(
    arg: datatypes.EdgeRouteItem
  ): Promise<datatypes.EndpointRequestHeaders> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/request_headers`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/request_headers`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteResponseHeadersModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteResponseHeadersModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteResponseHeadersReplace
  ): Promise<datatypes.EndpointResponseHeaders> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/response_headers`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(
    arg: datatypes.EdgeRouteItem
  ): Promise<datatypes.EndpointResponseHeaders> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/response_headers`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/response_headers`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteCompressionModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteCompressionModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteCompressionReplace
  ): Promise<datatypes.EndpointCompression> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/compression`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(
    arg: datatypes.EdgeRouteItem
  ): Promise<datatypes.EndpointCompression> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/compression`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/compression`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteCircuitBreakerModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteCircuitBreakerModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteCircuitBreakerReplace
  ): Promise<datatypes.EndpointCircuitBreaker> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/circuit_breaker`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(
    arg: datatypes.EdgeRouteItem
  ): Promise<datatypes.EndpointCircuitBreaker> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/circuit_breaker`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/circuit_breaker`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteWebhookVerificationModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteWebhookVerificationModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteWebhookVerificationReplace
  ): Promise<datatypes.EndpointWebhookValidation> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/webhook_verification`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(
    arg: datatypes.EdgeRouteItem
  ): Promise<datatypes.EndpointWebhookValidation> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/webhook_verification`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/webhook_verification`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteOAuthModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteOAuthModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteOAuthReplace
  ): Promise<datatypes.EndpointOAuth> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/oauth`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(arg: datatypes.EdgeRouteItem): Promise<datatypes.EndpointOAuth> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/oauth`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/oauth`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteSAMLModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteSamlModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteSAMLReplace
  ): Promise<datatypes.EndpointSAML> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/saml`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(arg: datatypes.EdgeRouteItem): Promise<datatypes.EndpointSAML> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/saml`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/saml`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteOIDCModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteOidcModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteOIDCReplace
  ): Promise<datatypes.EndpointOIDC> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/oidc`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(arg: datatypes.EdgeRouteItem): Promise<datatypes.EndpointOIDC> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/oidc`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/oidc`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteWebsocketTCPConverterModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteWebsocketTcpConverterModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteWebsocketTCPConverterReplace
  ): Promise<datatypes.EndpointWebsocketTCPConverter> {
    return this.httpClient
      .url(
        `/edges/https/${arg.edgeId}/routes/${arg.id}/websocket_tcp_converter`
      )
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(
    arg: datatypes.EdgeRouteItem
  ): Promise<datatypes.EndpointWebsocketTCPConverter> {
    return this.httpClient
      .url(
        `/edges/https/${arg.edgeId}/routes/${arg.id}/websocket_tcp_converter`
      )
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(
        `/edges/https/${arg.edgeId}/routes/${arg.id}/websocket_tcp_converter`
      )
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteUserAgentFilterModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteUserAgentFilterModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteUserAgentFilterReplace
  ): Promise<datatypes.EndpointUserAgentFilter> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/user_agent_filter`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(
    arg: datatypes.EdgeRouteItem
  ): Promise<datatypes.EndpointUserAgentFilter> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/user_agent_filter`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/user_agent_filter`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgeRouteTrafficPolicyModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgeRouteTrafficPolicyModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeRouteTrafficPolicyReplace
  ): Promise<datatypes.EndpointTrafficPolicy> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/traffic_policy`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(
    arg: datatypes.EdgeRouteItem
  ): Promise<datatypes.EndpointTrafficPolicy> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/traffic_policy`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(arg: datatypes.EdgeRouteItem): Promise<void> {
    return this.httpClient
      .url(`/edges/https/${arg.edgeId}/routes/${arg.id}/traffic_policy`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgesTCP {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgesTcp</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a TCP Edge
   */
  public create(arg: datatypes.TCPEdgeCreate): Promise<datatypes.TCPEdge> {
    return this.httpClient
      .url(`/edges/tcp`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Get a TCP Edge by ID
   */
  public get(id): Promise<datatypes.TCPEdge> {
    return this.httpClient
      .url(`/edges/tcp/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Returns a list of all TCP Edges on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.TCPEdge>> {
    const array: Array<datatypes.TCPEdge> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(arg: datatypes.Paging): Promise<datatypes.TCPEdgeList> {
    return this.httpClient
      .url(`/edges/tcp`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.TCPEdge[] = pagedList.tcpEdges;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Updates a TCP Edge by ID. If a module is not specified in the update, it will not be modified. However, each module configuration that is specified will completely replace the existing value. There is no way to delete an existing module via this API, instead use the delete module API.
   */
  public update(arg: datatypes.TCPEdgeUpdate): Promise<datatypes.TCPEdge> {
    return this.httpClient
      .url(`/edges/tcp/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a TCP Edge by ID
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/tcp/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class TCPEdgeBackendModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tcpEdgeBackendModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeBackendReplace
  ): Promise<datatypes.EndpointBackend> {
    return this.httpClient
      .url(`/edges/tcp/${arg.id}/backend`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.EndpointBackend> {
    return this.httpClient
      .url(`/edges/tcp/${id}/backend`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/tcp/${id}/backend`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class TCPEdgeIPRestrictionModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tcpEdgeIpRestrictionModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeIPRestrictionReplace
  ): Promise<datatypes.EndpointIPPolicy> {
    return this.httpClient
      .url(`/edges/tcp/${arg.id}/ip_restriction`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.EndpointIPPolicy> {
    return this.httpClient
      .url(`/edges/tcp/${id}/ip_restriction`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/tcp/${id}/ip_restriction`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class TCPEdgeTrafficPolicyModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tcpEdgeTrafficPolicyModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeTrafficPolicyReplace
  ): Promise<datatypes.EndpointTrafficPolicy> {
    return this.httpClient
      .url(`/edges/tcp/${arg.id}/traffic_policy`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.EndpointTrafficPolicy> {
    return this.httpClient
      .url(`/edges/tcp/${id}/traffic_policy`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/tcp/${id}/traffic_policy`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EdgesTLS {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>edgesTls</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a TLS Edge
   */
  public create(arg: datatypes.TLSEdgeCreate): Promise<datatypes.TLSEdge> {
    return this.httpClient
      .url(`/edges/tls`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Get a TLS Edge by ID
   */
  public get(id): Promise<datatypes.TLSEdge> {
    return this.httpClient
      .url(`/edges/tls/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Returns a list of all TLS Edges on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.TLSEdge>> {
    const array: Array<datatypes.TLSEdge> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(arg: datatypes.Paging): Promise<datatypes.TLSEdgeList> {
    return this.httpClient
      .url(`/edges/tls`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.TLSEdge[] = pagedList.tlsEdges;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Updates a TLS Edge by ID. If a module is not specified in the update, it will not be modified. However, each module configuration that is specified will completely replace the existing value. There is no way to delete an existing module via this API, instead use the delete module API.
   */
  public update(arg: datatypes.TLSEdgeUpdate): Promise<datatypes.TLSEdge> {
    return this.httpClient
      .url(`/edges/tls/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a TLS Edge by ID
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/tls/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class TLSEdgeBackendModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tlsEdgeBackendModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeBackendReplace
  ): Promise<datatypes.EndpointBackend> {
    return this.httpClient
      .url(`/edges/tls/${arg.id}/backend`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.EndpointBackend> {
    return this.httpClient
      .url(`/edges/tls/${id}/backend`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/tls/${id}/backend`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class TLSEdgeIPRestrictionModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tlsEdgeIpRestrictionModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeIPRestrictionReplace
  ): Promise<datatypes.EndpointIPPolicy> {
    return this.httpClient
      .url(`/edges/tls/${arg.id}/ip_restriction`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.EndpointIPPolicy> {
    return this.httpClient
      .url(`/edges/tls/${id}/ip_restriction`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/tls/${id}/ip_restriction`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class TLSEdgeMutualTLSModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tlsEdgeMutualTlsModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeMutualTLSReplace
  ): Promise<datatypes.EndpointMutualTLS> {
    return this.httpClient
      .url(`/edges/tls/${arg.id}/mutual_tls`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.EndpointMutualTLS> {
    return this.httpClient
      .url(`/edges/tls/${id}/mutual_tls`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/tls/${id}/mutual_tls`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class TLSEdgeTLSTerminationModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tlsEdgeTlsTerminationModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeTLSTerminationReplace
  ): Promise<datatypes.EndpointTLSTermination> {
    return this.httpClient
      .url(`/edges/tls/${arg.id}/tls_termination`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.EndpointTLSTermination> {
    return this.httpClient
      .url(`/edges/tls/${id}/tls_termination`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/tls/${id}/tls_termination`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class TLSEdgeTrafficPolicyModule {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tlsEdgeTrafficPolicyModule</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  public replace(
    arg: datatypes.EdgeTrafficPolicyReplace
  ): Promise<datatypes.EndpointTrafficPolicy> {
    return this.httpClient
      .url(`/edges/tls/${arg.id}/traffic_policy`)
      .put(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public get(id): Promise<datatypes.EndpointTrafficPolicy> {
    return this.httpClient
      .url(`/edges/tls/${id}/traffic_policy`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/edges/tls/${id}/traffic_policy`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

/**
 * Endpoints provides an API for querying the endpoint objects
 which define what tunnel or edge is used to serve a hostport.
 Only active endpoints associated with a tunnel or backend are returned.
 */
export class Endpoints {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>endpoints</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create an endpoint, currently available only for Cloud Endpoints
   */
  public create(arg: datatypes.EndpointCreate): Promise<datatypes.Endpoint> {
    return this.httpClient
      .url(`/endpoints`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all active endpoints on the account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.Endpoint>> {
    const array: Array<datatypes.Endpoint> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.EndpointListArgs
  ): Promise<datatypes.EndpointList> {
    return this.httpClient
      .url(`/endpoints`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.EndpointListArgs = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.Endpoint[] = pagedList.endpoints;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Get the status of an endpoint by ID
   */
  public get(id): Promise<datatypes.Endpoint> {
    return this.httpClient
      .url(`/endpoints/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Update an Endpoint by ID, currently available only for Cloud Endpoints
   */
  public update(arg: datatypes.EndpointUpdate): Promise<datatypes.Endpoint> {
    return this.httpClient
      .url(`/endpoints/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an Endpoint by ID, currently available only for Cloud Endpoints
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/endpoints/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

export class EventDestinations {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>eventDestinations</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new Event Destination. It will not apply to anything until it is associated with an Event Subscription.
   */
  public create(
    arg: datatypes.EventDestinationCreate
  ): Promise<datatypes.EventDestination> {
    return this.httpClient
      .url(`/event_destinations`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an Event Destination. If the Event Destination is still referenced by an Event Subscription.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/event_destinations/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about an Event Destination by ID.
   */
  public get(id): Promise<datatypes.EventDestination> {
    return this.httpClient
      .url(`/event_destinations/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all Event Destinations on this account.
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.EventDestination>> {
    const array: Array<datatypes.EventDestination> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.EventDestinationList> {
    return this.httpClient
      .url(`/event_destinations`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.EventDestination[] = pagedList.eventDestinations;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of an Event Destination.
   */
  public update(
    arg: datatypes.EventDestinationUpdate
  ): Promise<datatypes.EventDestination> {
    return this.httpClient
      .url(`/event_destinations/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

export class EventSubscriptions {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>eventSubscriptions</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create an Event Subscription.
   */
  public create(
    arg: datatypes.EventSubscriptionCreate
  ): Promise<datatypes.EventSubscription> {
    return this.httpClient
      .url(`/event_subscriptions`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an Event Subscription.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/event_subscriptions/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get an Event Subscription by ID.
   */
  public get(id): Promise<datatypes.EventSubscription> {
    return this.httpClient
      .url(`/event_subscriptions/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List this Account's Event Subscriptions.
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.EventSubscription>> {
    const array: Array<datatypes.EventSubscription> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.EventSubscriptionList> {
    return this.httpClient
      .url(`/event_subscriptions`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.EventSubscription[] = pagedList.eventSubscriptions;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update an Event Subscription.
   */
  public update(
    arg: datatypes.EventSubscriptionUpdate
  ): Promise<datatypes.EventSubscription> {
    return this.httpClient
      .url(`/event_subscriptions/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

export class EventSources {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>eventSources</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Add an additional type for which this event subscription will trigger
   */
  public create(
    arg: datatypes.EventSourceCreate
  ): Promise<datatypes.EventSource> {
    return this.httpClient
      .url(`/event_subscriptions/${arg.subscriptionId}/sources`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Remove a type for which this event subscription will trigger
   */
  public delete(arg: datatypes.EventSourceItem): Promise<void> {
    return this.httpClient
      .url(`/event_subscriptions/${arg.subscriptionId}/sources/${arg.type}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get the details for a given type that triggers for the given event subscription
   */
  public get(arg: datatypes.EventSourceItem): Promise<datatypes.EventSource> {
    return this.httpClient
      .url(`/event_subscriptions/${arg.subscriptionId}/sources/${arg.type}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List the types for which this event subscription will trigger
   */
  public list(
    arg: datatypes.EventSourcePaging
  ): Promise<datatypes.EventSourceList> {
    return this.httpClient
      .url(`/event_subscriptions/${arg.subscriptionId}/sources`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Update the type for which this event subscription will trigger
   */
  public update(
    arg: datatypes.EventSourceUpdate
  ): Promise<datatypes.EventSource> {
    return this.httpClient
      .url(`/event_subscriptions/${arg.subscriptionId}/sources/${arg.type}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * IP Policies are reusable groups of CIDR ranges with an `allow` or `deny`
 action. They can be attached to endpoints via the Endpoint Configuration IP
 Policy module. They can also be used with IP Restrictions to control source
 IP ranges that can start tunnel sessions and connect to the API and dashboard.
 */
export class IPPolicies {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>ipPolicies</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new IP policy. It will not apply to any traffic until you associate to a traffic source via an endpoint configuration or IP restriction.
   */
  public create(arg: datatypes.IPPolicyCreate): Promise<datatypes.IPPolicy> {
    return this.httpClient
      .url(`/ip_policies`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an IP policy. If the IP policy is referenced by another object for the purposes of traffic restriction it will be treated as if the IP policy remains but has zero rules.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/ip_policies/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about an IP policy by ID.
   */
  public get(id): Promise<datatypes.IPPolicy> {
    return this.httpClient
      .url(`/ip_policies/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all IP policies on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.IPPolicy>> {
    const array: Array<datatypes.IPPolicy> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.IPPolicyList> {
    return this.httpClient
      .url(`/ip_policies`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.IPPolicy[] = pagedList.ipPolicies;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of an IP policy by ID
   */
  public update(arg: datatypes.IPPolicyUpdate): Promise<datatypes.IPPolicy> {
    return this.httpClient
      .url(`/ip_policies/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * IP Policy Rules are the IPv4 or IPv6 CIDRs entries that
 make up an IP Policy.
 */
export class IPPolicyRules {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>ipPolicyRules</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new IP policy rule attached to an IP Policy.
   */
  public create(
    arg: datatypes.IPPolicyRuleCreate
  ): Promise<datatypes.IPPolicyRule> {
    return this.httpClient
      .url(`/ip_policy_rules`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an IP policy rule.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/ip_policy_rules/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about an IP policy rule by ID.
   */
  public get(id): Promise<datatypes.IPPolicyRule> {
    return this.httpClient
      .url(`/ip_policy_rules/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all IP policy rules on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.IPPolicyRule>> {
    const array: Array<datatypes.IPPolicyRule> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.IPPolicyRuleList> {
    return this.httpClient
      .url(`/ip_policy_rules`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.IPPolicyRule[] = pagedList.ipPolicyRules;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of an IP policy rule by ID
   */
  public update(
    arg: datatypes.IPPolicyRuleUpdate
  ): Promise<datatypes.IPPolicyRule> {
    return this.httpClient
      .url(`/ip_policy_rules/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * An IP restriction is a restriction placed on the CIDRs that are allowed to
 initiate traffic to a specific aspect of your ngrok account. An IP
 restriction has a type which defines the ingress it applies to. IP
 restrictions can be used to enforce the source IPs that can make API
 requests, log in to the dashboard, start ngrok agents, and connect to your
 public-facing endpoints.
 */
export class IPRestrictions {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>ipRestrictions</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new IP restriction
   */
  public create(
    arg: datatypes.IPRestrictionCreate
  ): Promise<datatypes.IPRestriction> {
    return this.httpClient
      .url(`/ip_restrictions`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an IP restriction
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/ip_restrictions/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about an IP restriction
   */
  public get(id): Promise<datatypes.IPRestriction> {
    return this.httpClient
      .url(`/ip_restrictions/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all IP restrictions on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.IPRestriction>> {
    const array: Array<datatypes.IPRestriction> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.IPRestrictionList> {
    return this.httpClient
      .url(`/ip_restrictions`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.IPRestriction[] = pagedList.ipRestrictions;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of an IP restriction by ID
   */
  public update(
    arg: datatypes.IPRestrictionUpdate
  ): Promise<datatypes.IPRestriction> {
    return this.httpClient
      .url(`/ip_restrictions/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * Reserved Addresses are TCP addresses that can be used to listen for traffic.
 TCP address hostnames and ports are assigned by ngrok, they cannot be
 chosen.
 */
export class ReservedAddrs {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>reservedAddrs</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new reserved address.
   */
  public create(
    arg: datatypes.ReservedAddrCreate
  ): Promise<datatypes.ReservedAddr> {
    return this.httpClient
      .url(`/reserved_addrs`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a reserved address.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/reserved_addrs/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get the details of a reserved address.
   */
  public get(id): Promise<datatypes.ReservedAddr> {
    return this.httpClient
      .url(`/reserved_addrs/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all reserved addresses on this account.
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.ReservedAddr>> {
    const array: Array<datatypes.ReservedAddr> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.ReservedAddrList> {
    return this.httpClient
      .url(`/reserved_addrs`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.ReservedAddr[] = pagedList.reservedAddrs;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update the attributes of a reserved address.
   */
  public update(
    arg: datatypes.ReservedAddrUpdate
  ): Promise<datatypes.ReservedAddr> {
    return this.httpClient
      .url(`/reserved_addrs/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * Reserved Domains are hostnames that you can listen for traffic on. Domains
 can be used to listen for http, https, or tls traffic. You may use a domain
 that you own by creating a CNAME record specified in the returned resource.
 This CNAME record points traffic for that domain to ngrok's edge servers.
 */
export class ReservedDomains {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>reservedDomains</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new reserved domain.
   */
  public create(
    arg: datatypes.ReservedDomainCreate
  ): Promise<datatypes.ReservedDomain> {
    return this.httpClient
      .url(`/reserved_domains`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a reserved domain.
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/reserved_domains/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get the details of a reserved domain.
   */
  public get(id): Promise<datatypes.ReservedDomain> {
    return this.httpClient
      .url(`/reserved_domains/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all reserved domains on this account.
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.ReservedDomain>> {
    const array: Array<datatypes.ReservedDomain> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.ReservedDomainList> {
    return this.httpClient
      .url(`/reserved_domains`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.ReservedDomain[] = pagedList.reservedDomains;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update the attributes of a reserved domain.
   */
  public update(
    arg: datatypes.ReservedDomainUpdate
  ): Promise<datatypes.ReservedDomain> {
    return this.httpClient
      .url(`/reserved_domains/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Detach the certificate management policy attached to a reserved domain.
   */
  public deleteCertificateManagementPolicy(id): Promise<void> {
    return this.httpClient
      .url(`/reserved_domains/${id}/certificate_management_policy`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Detach the certificate attached to a reserved domain.
   */
  public deleteCertificate(id): Promise<void> {
    return this.httpClient
      .url(`/reserved_domains/${id}/certificate`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
}

/**
 * Secrets is an api service for securely storing and managing sensitive data such as secrets, credentials, and tokens.
 */
export class Secrets {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>secrets</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new Secret
   */
  public create(arg: datatypes.SecretCreate): Promise<datatypes.Secret> {
    return this.httpClient
      .url(`/vault_secrets`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Update an existing Secret by ID
   */
  public update(arg: datatypes.SecretUpdate): Promise<datatypes.Secret> {
    return this.httpClient
      .url(`/vault_secrets/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a Secret
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/vault_secrets/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get a Secret by ID
   */
  public get(id): Promise<datatypes.Secret> {
    return this.httpClient
      .url(`/vault_secrets/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all Secrets owned by account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.Secret>> {
    const array: Array<datatypes.Secret> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.SecretList> {
    return this.httpClient
      .url(`/vault_secrets`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.Secret[] = pagedList.secrets;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
}

export class ServiceUsers {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>serviceUsers</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new service user
   */
  public create(
    arg: datatypes.ServiceUserCreate
  ): Promise<datatypes.ServiceUser> {
    return this.httpClient
      .url(`/service_users`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a service user by ID
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/service_users/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get the details of a Bot User by ID.
   */
  public get(id): Promise<datatypes.ServiceUser> {
    return this.httpClient
      .url(`/service_users/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all service users in this account.
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.ServiceUser>> {
    const array: Array<datatypes.ServiceUser> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.ServiceUserList> {
    return this.httpClient
      .url(`/service_users`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.ServiceUser[] = pagedList.serviceUsers;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of a service user by ID.
   */
  public update(
    arg: datatypes.ServiceUserUpdate
  ): Promise<datatypes.ServiceUser> {
    return this.httpClient
      .url(`/service_users/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * An SSH Certificate Authority is a pair of an SSH Certificate and its private
 key that can be used to sign other SSH host and user certificates.
 */
export class SSHCertificateAuthorities {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>sshCertificateAuthorities</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new SSH Certificate Authority
   */
  public create(
    arg: datatypes.SSHCertificateAuthorityCreate
  ): Promise<datatypes.SSHCertificateAuthority> {
    return this.httpClient
      .url(`/ssh_certificate_authorities`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an SSH Certificate Authority
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/ssh_certificate_authorities/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about an SSH Certificate Authority
   */
  public get(id): Promise<datatypes.SSHCertificateAuthority> {
    return this.httpClient
      .url(`/ssh_certificate_authorities/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all SSH Certificate Authorities on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.SSHCertificateAuthority>> {
    const array: Array<datatypes.SSHCertificateAuthority> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.SSHCertificateAuthorityList> {
    return this.httpClient
      .url(`/ssh_certificate_authorities`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.SSHCertificateAuthority[] =
        pagedList.sshCertificateAuthorities;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update an SSH Certificate Authority
   */
  public update(
    arg: datatypes.SSHCertificateAuthorityUpdate
  ): Promise<datatypes.SSHCertificateAuthority> {
    return this.httpClient
      .url(`/ssh_certificate_authorities/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * SSH Credentials are SSH public keys that can be used to start SSH tunnels
 via the ngrok SSH tunnel gateway.
 */
export class SSHCredentials {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>sshCredentials</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new ssh_credential from an uploaded public SSH key. This ssh credential can be used to start new tunnels via ngrok's SSH gateway.
   */
  public create(
    arg: datatypes.SSHCredentialCreate
  ): Promise<datatypes.SSHCredential> {
    return this.httpClient
      .url(`/ssh_credentials`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an ssh_credential by ID
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/ssh_credentials/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about an ssh_credential
   */
  public get(id): Promise<datatypes.SSHCredential> {
    return this.httpClient
      .url(`/ssh_credentials/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all ssh credentials on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.SSHCredential>> {
    const array: Array<datatypes.SSHCredential> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.SSHCredentialList> {
    return this.httpClient
      .url(`/ssh_credentials`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.SSHCredential[] = pagedList.sshCredentials;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of an ssh_credential by ID
   */
  public update(
    arg: datatypes.SSHCredentialUpdate
  ): Promise<datatypes.SSHCredential> {
    return this.httpClient
      .url(`/ssh_credentials/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * SSH Host Certificates along with the corresponding private key allows an SSH
 server to assert its authenticity to connecting SSH clients who trust the
 SSH Certificate Authority that was used to sign the certificate.
 */
export class SSHHostCertificates {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>sshHostCertificates</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new SSH Host Certificate
   */
  public create(
    arg: datatypes.SSHHostCertificateCreate
  ): Promise<datatypes.SSHHostCertificate> {
    return this.httpClient
      .url(`/ssh_host_certificates`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an SSH Host Certificate
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/ssh_host_certificates/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about an SSH Host Certificate
   */
  public get(id): Promise<datatypes.SSHHostCertificate> {
    return this.httpClient
      .url(`/ssh_host_certificates/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all SSH Host Certificates issued on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.SSHHostCertificate>> {
    const array: Array<datatypes.SSHHostCertificate> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.Paging
  ): Promise<datatypes.SSHHostCertificateList> {
    return this.httpClient
      .url(`/ssh_host_certificates`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.SSHHostCertificate[] =
        pagedList.sshHostCertificates;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update an SSH Host Certificate
   */
  public update(
    arg: datatypes.SSHHostCertificateUpdate
  ): Promise<datatypes.SSHHostCertificate> {
    return this.httpClient
      .url(`/ssh_host_certificates/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * SSH User Certificates are presented by SSH clients when connecting to an SSH
 server to authenticate their connection. The SSH server must trust the SSH
 Certificate Authority used to sign the certificate.
 */
export class SSHUserCertificates {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>sshUserCertificates</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new SSH User Certificate
   */
  public create(
    arg: datatypes.SSHUserCertificateCreate
  ): Promise<datatypes.SSHUserCertificate> {
    return this.httpClient
      .url(`/ssh_user_certificates`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete an SSH User Certificate
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/ssh_user_certificates/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about an SSH User Certificate
   */
  public get(id): Promise<datatypes.SSHUserCertificate> {
    return this.httpClient
      .url(`/ssh_user_certificates/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all SSH User Certificates issued on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.SSHUserCertificate>> {
    const array: Array<datatypes.SSHUserCertificate> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.Paging
  ): Promise<datatypes.SSHUserCertificateList> {
    return this.httpClient
      .url(`/ssh_user_certificates`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.SSHUserCertificate[] =
        pagedList.sshUserCertificates;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update an SSH User Certificate
   */
  public update(
    arg: datatypes.SSHUserCertificateUpdate
  ): Promise<datatypes.SSHUserCertificate> {
    return this.httpClient
      .url(`/ssh_user_certificates/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * TLS Certificates are pairs of x509 certificates and their matching private
 key that can be used to terminate TLS traffic. TLS certificates are unused
 until they are attached to a Domain. TLS Certificates may also be
 provisioned by ngrok automatically for domains on which you have enabled
 automated certificate provisioning.
 */
export class TLSCertificates {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tlsCertificates</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Upload a new TLS certificate
   */
  public create(
    arg: datatypes.TLSCertificateCreate
  ): Promise<datatypes.TLSCertificate> {
    return this.httpClient
      .url(`/tls_certificates`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a TLS certificate
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/tls_certificates/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get detailed information about a TLS certificate
   */
  public get(id): Promise<datatypes.TLSCertificate> {
    return this.httpClient
      .url(`/tls_certificates/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * List all TLS certificates on this account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.TLSCertificate>> {
    const array: Array<datatypes.TLSCertificate> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.TLSCertificateList> {
    return this.httpClient
      .url(`/tls_certificates`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.TLSCertificate[] = pagedList.tlsCertificates;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Update attributes of a TLS Certificate by ID
   */
  public update(
    arg: datatypes.TLSCertificateUpdate
  ): Promise<datatypes.TLSCertificate> {
    return this.httpClient
      .url(`/tls_certificates/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * Tunnels provide endpoints to access services exposed by a running ngrok
 agent tunnel session or an SSH reverse tunnel session.
 */
export class Tunnels {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>tunnels</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * List all online tunnels currently running on the account.
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.Tunnel>> {
    const array: Array<datatypes.Tunnel> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(arg: datatypes.Paging): Promise<datatypes.TunnelList> {
    return this.httpClient
      .url(`/tunnels`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.Paging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.Tunnel[] = pagedList.tunnels;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * Get the status of a tunnel by ID
   */
  public get(id): Promise<datatypes.Tunnel> {
    return this.httpClient
      .url(`/tunnels/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
}

/**
 * Vaults is an api service for securely storing and managing sensitive data such as secrets, credentials, and tokens.
 */
export class Vaults {
  private httpClient: Wretcher;

  /** Do not construct this object directly, use the <code>vaults</code> property of an <code>Ngrok</code> client object instead. */
  public constructor(httpClient: Wretcher) {
    this.httpClient = httpClient;
  }
  /**
   * Create a new Vault
   */
  public create(arg: datatypes.VaultCreate): Promise<datatypes.Vault> {
    return this.httpClient
      .url(`/vaults`)
      .post(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Update an existing Vault by ID
   */
  public update(arg: datatypes.VaultUpdate): Promise<datatypes.Vault> {
    return this.httpClient
      .url(`/vaults/${arg.id}`)
      .patch(util.serializeArgument(arg))
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Delete a Vault
   */
  public delete(id): Promise<void> {
    return this.httpClient
      .url(`/vaults/${id}`)
      .delete()
      .res()
      .then(f => f, util.onRejected);
  }
  /**
   * Get a Vault by ID
   */
  public get(id): Promise<datatypes.Vault> {
    return this.httpClient
      .url(`/vaults/${id}`)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(f => f, util.onRejected);
  }
  /**
   * Get Secrets by Vault ID
   */
  public async getSecretsByVault(
    id,
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.Secret>> {
    const array: Array<datatypes.Secret> = [];
    for await (const item of this._getSecretsByVault_asyncList(
      id,
      beforeId,
      limit
    )) {
      array.push(item);
    }
    return array;
  }

  private _getSecretsByVault_pagedList(
    arg: datatypes.ItemPaging
  ): Promise<datatypes.SecretList> {
    return this.httpClient
      .url(`/vaults/${arg.id}/secrets`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_getSecretsByVault_asyncList(
    id,
    beforeId: string,
    limit = '100'
  ) {
    let nextPage = 'initial loop';
    let page: datatypes.ItemPaging = { id: id, limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }
    page.id = id;

    while (nextPage) {
      const pagedList = await this._getSecretsByVault_pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.Secret[] = pagedList.secrets;

      if (nextPage) {
        page = {
          id: id,
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
  /**
   * List all Vaults owned by account
   */
  public async list(
    beforeId?: string,
    limit?: string
  ): Promise<Array<datatypes.Vault>> {
    const array: Array<datatypes.Vault> = [];
    for await (const item of this._asyncList(beforeId, limit)) {
      array.push(item);
    }
    return array;
  }

  private _pagedList(
    arg: datatypes.FilteredPaging
  ): Promise<datatypes.VaultList> {
    return this.httpClient
      .url(`/vaults`)
      .query(arg)
      .get()
      .json(payload => util.deserializeResult(payload))
      .then(util.onFulfilled, util.onRejected);
  }

  private async *_asyncList(beforeId: string, limit = '100') {
    let nextPage = 'initial loop';
    let page: datatypes.FilteredPaging = { limit: limit };

    if (beforeId) {
      page.beforeId = beforeId;
    }

    while (nextPage) {
      const pagedList = await this._pagedList(page);
      nextPage = pagedList.nextPageUri;
      const items: datatypes.Vault[] = pagedList.vaults;

      if (nextPage) {
        page = {
          beforeId: items[items.length - 1].id,
          limit: limit,
        };
      }

      for (const item of items) {
        yield item;
      }
    }
  }
}
