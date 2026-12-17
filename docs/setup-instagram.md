# Connect Instagram to the uploader (one time, ~15 min)

1. **Instagram app** (phone): log in as **Stick Facts** -> Settings -> *Account type and tools* -> **Switch to professional account** -> **Creator** (any category, e.g. "Education"). Skip connecting Facebook if asked.
2. **developers.facebook.com** (PC): log in with Facebook (create a developer account if asked) -> **My Apps** -> **Create app**.
   - App name `Stick Facts Uploader`, your email.
   - Use case: **Manage messaging & content on Instagram**. Business portfolio: "I don't want to connect a business portfolio yet". Create.
3. In the app: **Instagram** (or *Use cases -> Customize*) -> **API setup with Instagram login**.
   - Section **Generate access tokens** -> **Add account** -> log in as Stick Facts -> allow.
   - Next to the account: copy the **Instagram user ID** (a number) and click **Generate token** -> copy the **access token** (starts `IG`). Don't share either in chat.
4. GitHub -> repo **Settings -> Secrets and variables -> Actions -> Repository secrets -> New repository secret**:
   - `IG_USER_ID` = the number
   - `IG_ACCESS_TOKEN` = the token
5. The token lasts **60 days**. Generate a new one in the same place before then and update the secret.
