# Database Migration Export

This folder contains the complete database schema exported from your Lovable Cloud project.

## How to Use This Migration

### Step 1: Create a New Lovable Project
1. Go to [lovable.dev](https://lovable.dev)
2. Create a new project
3. Go to Settings → Tools → **Disable Lovable Cloud** (important!)

### Step 2: Set Up Your Own Supabase Project
1. Create a new project at [supabase.com](https://supabase.com)
2. Wait for your project to be ready
3. Get your project credentials:
   - Project URL
   - Anon/Public Key
   - Service Role Key (for migrations)

### Step 3: Install Supabase Client in Your New Lovable Project
In your new Lovable project, you'll need to add the Supabase package and create the client configuration manually.

### Step 4: Run the Migrations
Run the SQL files in your Supabase SQL Editor in this order:

1. **01_enums.sql** - Creates custom enum types
2. **02_tables.sql** - Creates all database tables
3. **03_functions.sql** - Creates database functions
4. **04_triggers.sql** - Sets up triggers
5. **05_rls_policies.sql** - Enables RLS and creates security policies

### Step 5: Configure Authentication
In your Supabase dashboard:
1. Go to Authentication → Settings
2. Enable **Email** provider
3. Disable **Email Confirmations** for testing (recommended)
4. Set up your site URL and redirect URLs

### Step 6: Create Your First Admin User
After setting up authentication, you'll need to manually assign the admin role to your first user:

```sql
-- First, sign up a user through your app
-- Then run this in SQL Editor to make them an admin:
INSERT INTO public.user_roles (user_id, role)
VALUES ('YOUR_USER_ID_HERE', 'admin');
```

### Step 7: Connect Your Lovable Project
Create these files in your new Lovable project:

**.env**
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_anon_key
```

**src/integrations/supabase/client.ts**
```typescript
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});
```

## Notes
- All tables have Row Level Security (RLS) enabled
- Authentication is role-based with three roles: admin, manager, doer
- New users automatically get the 'doer' role
- The `handle_new_user()` trigger creates a profile for each new user
- Make sure to run migrations in the correct order

## Data Export (Optional)
If you need to export existing data from your current project, you can:
1. Use Supabase's data export features
2. Or manually query and export data using the Supabase SQL Editor
