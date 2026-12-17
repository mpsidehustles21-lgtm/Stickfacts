# Connect Instagram to the uploader (one time)

1. In the Instagram app: Settings -> Account type and tools -> switch **Stick Facts** to a **Creator** (or Business) account.
2. developers.facebook.com -> My Apps -> Create app -> use case "Manage messaging & content on Instagram" (Instagram API with Instagram Login).
3. In the app: Instagram -> API setup with Instagram business login -> **Add account** -> log in as Stick Facts -> generate an **access token** (long-lived, 60 days). Also note the **Instagram user ID** shown there.
4. GitHub repo -> Settings -> Secrets and variables -> Actions: add `IG_USER_ID` and `IG_ACCESS_TOKEN`.
5. The token lasts 60 days: generate a new one and replace the secret before then.
