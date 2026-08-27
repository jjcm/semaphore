import Vue from 'vue';
import VueRouter from 'vue-router';
// The auth view is the entry route for signed-out visitors, so it stays in
// the entry bundle. Every other route is loaded on demand: signed-out
// visitors never pay for authenticated views, and signed-in users only load
// the views they visit.
import Auth from '../views/Auth.vue';

const RestoreProject = () => import('@/views/project/RestoreProject.vue');
const Tasks = () => import('@/views/Tasks.vue');
const TaskList = () => import('@/components/TaskList.vue');
const TemplateDetails = () => import('@/views/project/template/TemplateDetails.vue');
const TemplateTerraformState = () => import('@/views/project/template/TemplateTerraformState.vue');
const Invites = () => import('@/views/project/Invites.vue');
const TemplatePerms = () => import('@/views/project/template/TemplatePerms.vue');
const Roles = () => import('@/views/Roles.vue');
const Schedule = () => import('../views/project/Schedule.vue');
const History = () => import('../views/project/History.vue');
const Activity = () => import('../views/project/Activity.vue');
const Settings = () => import('../views/project/Settings.vue');
const Templates = () => import('../views/project/Templates.vue');
const TemplateView = () => import('../views/project/TemplateView.vue');
const Environment = () => import('../views/project/Environment.vue');
const Inventory = () => import('../views/project/Inventory.vue');
const Keys = () => import('../views/project/Keys.vue');
const Repositories = () => import('../views/project/Repositories.vue');
const Team = () => import('../views/project/Team.vue');
const Users = () => import('../views/Users.vue');
const New = () => import('../views/project/New.vue');
const Integrations = () => import('../views/project/Integrations.vue');
const IntegrationExtractor = () => import('../views/project/IntegrationExtractor.vue');
const Apps = () => import('../views/Apps.vue');
const Runners = () => import('../views/Runners.vue');
const Cluster = () => import('../views/Cluster.vue');
const Stats = () => import('../views/project/Stats.vue');
const Tokens = () => import('../views/Tokens.vue');
const AcceptInvite = () => import('../views/AcceptInvite.vue');
const SecretStorage = () => import('../views/project/SecretStorages.vue');
const Workflows = () => import('../views/project/Workflows.vue');
const WorkflowView = () => import('../views/project/WorkflowView.vue');
const WorkflowRuns = () => import('../views/project/workflow/WorkflowRuns.vue');
const WorkflowStats = () => import('../views/project/workflow/WorkflowStats.vue');
const WorkflowRun = () => import('../views/project/WorkflowRun.vue');
const WorkflowEditor = () => import('../views/project/WorkflowEditor.vue');

Vue.use(VueRouter);

const routes = [
  {
    path: '/project/new',
    component: New,
  },
  {
    path: '/project/restore',
    component: RestoreProject,
  },
  {
    path: '/project/:projectId',
    redirect: '/project/:projectId/history',
  },
  {
    path: '/project/:projectId/secret_storages',
    component: SecretStorage,
  },
  {
    path: '/project/:projectId/history',
    component: History,
  },
  {
    path: '/project/:projectId/stats',
    component: Stats,
  },
  {
    path: '/project/:projectId/activity',
    component: Activity,
  },
  {
    path: '/project/:projectId/runners',
    component: Runners,
  },
  {
    path: '/project/:projectId/schedule',
    component: Schedule,
  },
  {
    path: '/project/:projectId/settings',
    component: Settings,
  },
  {
    path: '/project/:projectId/templates',
    component: Templates,
  },
  {
    path: '/project/:projectId/workflows',
    component: Workflows,
  },
  {
    path: '/project/:projectId/workflows/new',
    component: WorkflowEditor,
  },
  {
    path: '/project/:projectId/workflows/:workflowId/edit',
    component: WorkflowEditor,
  },
  {
    path: '/project/:projectId/workflows/:workflowId/runs/:runId',
    component: WorkflowRun,
  },
  {
    path: '/project/:projectId/workflows/:workflowId',
    redirect: '/project/:projectId/workflows/:workflowId/runs',
    component: WorkflowView,
    children: [{
      path: 'runs',
      component: WorkflowRuns,
    }, {
      path: 'stats',
      component: WorkflowStats,
    }],
  },
  {
    path: '/project/:projectId/views/:viewId/templates',
    component: Templates,
  },
  {
    path: '/project/:projectId/templates/:templateId',
    redirect: '/project/:projectId/templates/:templateId/tasks',
    component: TemplateView,
    children: [{
      path: 'tasks',
      component: TaskList,
    }, {
      path: 'details',
      component: TemplateDetails,
    }, {
      path: 'perms',
      component: TemplatePerms,
    }, {
      path: 'state',
      component: TemplateTerraformState,
    }],
  },
  {
    path: '/project/:projectId/views/:viewId/templates/:templateId',
    redirect: '/project/:projectId/views/:viewId/templates/:templateId/tasks',
    component: TemplateView,
    children: [{
      path: 'tasks',
      component: TaskList,
    }, {
      path: 'details',
      component: TemplateDetails,
    }, {
      path: 'perms',
      component: TemplatePerms,
    }, {
      path: 'state',
      component: TemplateTerraformState,
    }],
  },
  {
    path: '/project/:projectId/environment',
    component: Environment,
  },
  {
    path: '/project/:projectId/inventory',
    component: Inventory,
  },
  {
    path: '/project/:projectId/integrations',
    component: Integrations,
  },
  {
    path: '/project/:projectId/integrations/:integrationId',
    component: IntegrationExtractor,
  },
  {
    path: '/project/:projectId/repositories',
    component: Repositories,
  },
  {
    path: '/project/:projectId/keys',
    component: Keys,
  },
  {
    path: '/project/:projectId/team',
    component: Team,
  },
  {
    path: '/project/:projectId/invites',
    component: Invites,
  },
  {
    path: '/project/:projectId/roles',
    component: Roles,
  },
  {
    path: '/auth/login',
    component: Auth,
  },
  {
    path: '/users',
    component: Users,
  },
  {
    path: '/roles',
    component: Roles,
  },
  {
    path: '/runners',
    component: Runners,
  },
  {
    path: '/cluster',
    component: Cluster,
  },
  {
    path: '/tasks',
    component: Tasks,
  },
  {
    path: '/apps',
    component: Apps,
  },
  {
    path: '/tokens',
    component: Tokens,
  },
  {
    path: '/accept-invite/:token',
    component: AcceptInvite,
    props: true,
  },
];

const router = new VueRouter({
  mode: 'history',
  routes,
});

export default router;
