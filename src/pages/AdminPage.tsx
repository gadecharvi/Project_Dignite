import React, { useCallback, useEffect, useState } from 'react';
import {
  Check,
  KeyRound,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../context/AuthContext';
import { EndlessKnotIcon } from '../components/DigniteMark';
import type {
  BlogPost,
  ContactSubmission,
  GalleryItem,
  GlobalMessage,
  Initiative,
  SiteStat,
  TeamMember,
} from '../types';

type AdminTab =
  | 'messages'
  | 'team'
  | 'initiatives'
  | 'gallery'
  | 'stories'
  | 'stats'
  | 'enquiries';

interface OverviewPayload {
  messages: GlobalMessage[];
  team: TeamMember[];
  initiatives: Initiative[];
  gallery: GalleryItem[];
  posts: BlogPost[];
  stats: SiteStat[];
  contacts: ContactSubmission[];
}

export const AdminPage: React.FC = () => {
  const {
    adminUser,
    loading,
    passcodeConfigured,
    authError,
    getAuthToken,
    signInWithGoogle,
    signInWithPasscode,
    setupFirstPasscode,
    logout,
  } = useAdminAuth();

  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('messages');
  const [data, setData] = useState<OverviewPayload | null>(null);
  const [fetching, setFetching] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Message filters
  const [msgStatusFilter, setMsgStatusFilter] = useState('pending');
  const [msgSearch, setMsgSearch] = useState('');
  const [msgCategoryFilter, setMsgCategoryFilter] = useState('All');

  // New Team Member form
  const [teamForm, setTeamForm] = useState({
    fullName: '',
    designation: '',
    tier: 'member',
    intro: '',
    responsibilities: '',
    instagramHandle: '',
    photoUrl: '',
  });
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);

  // New Initiative form
  const [initForm, setInitForm] = useState({
    title: '',
    category: 'Intergenerational Engagement',
    description: '',
    objective: '',
    targetCommunity: '',
    status: 'Upcoming / Planning',
    dateLabel: 'Planned Programme',
    outcomes: '',
    imageUrl: '/src/assets/images/hero_intergenerational_connection_1796129999719.jpg',
  });

  // New Gallery form
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    caption: '',
    category: 'Community Engagement',
    mediaType: 'image',
    mediaUrl: '',
    eventName: '',
    eventDate: '',
  });

  // New Blog Post form
  const [blogForm, setBlogForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: 'Project Dignité',
    category: 'Stories of Kindness',
    readingTime: '4 min read',
    coverImageUrl: '/src/assets/images/story_editorial_portrait_1796130001631.jpg',
  });

  const authedFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      const token = await getAuthToken();
      if (!token) throw new Error('Authentication required');
      const res = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          ...(options.headers || {}),
        },
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Action failed');
      return json;
    },
    [getAuthToken]
  );

  const loadOverview = useCallback(async () => {
    if (!adminUser) return;
    setFetching(true);
    try {
      const payload = await authedFetch('/api/admin/overview');
      setData(payload);
    } catch (err: unknown) {
      setActionNotice(err instanceof Error ? err.message : 'Unable to load admin data');
    } finally {
      setFetching(false);
    }
  }, [adminUser, authedFetch]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const notify = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 3200);
  };

  const handlePasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginBusy(true);
    try {
      if (!passcodeConfigured) {
        if (passcodeInput.length < 8) {
          throw new Error('Choose a passcode of at least 8 characters.');
        }
        if (passcodeInput !== confirmPasscode) {
          throw new Error('Passcodes do not match.');
        }
        await setupFirstPasscode(passcodeInput);
      } else {
        await signInWithPasscode(passcodeInput);
      }
      setPasscodeInput('');
      setConfirmPasscode('');
    } catch (err: unknown) {
      setLoginError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoginBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center text-sm text-[#172B55]/70">
        Verifying administrator session...
      </div>
    );
  }

  if (!adminUser) {
    return (
      <div className="bg-gingham-subtle min-h-[75vh] py-16 px-4">
        <div className="mx-auto max-w-md rounded-3xl border border-[#C9DDF5] bg-white p-8 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="rounded-2xl bg-[#E4F0FC] p-3 border border-[#C9DDF5]">
              <EndlessKnotIcon className="w-8 h-8" color="#1746B8" />
            </div>
            <h1 className="mt-4 font-editorial text-3xl font-semibold text-[#172B55]">
              Project Dignité Admin
            </h1>
            <p className="mt-1.5 text-xs text-[#172B55]/75">
              Protected workspace for moderating Global Voices, managing team profiles, initiatives, gallery, stories, and verified statistics.
            </p>
          </div>

          <div className="mt-7 space-y-5">
            <button
              type="button"
              onClick={signInWithGoogle}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-4 py-3 text-sm font-semibold text-[#172B55] hover:bg-[#E4F0FC] transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#1746B8]" />
              <span>Sign in with Authorised Google Account</span>
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[#E4F0FC]" />
              <span className="mx-3 text-[11px] font-medium uppercase tracking-wider text-[#172B55]/50">
                or
              </span>
              <div className="flex-grow border-t border-[#E4F0FC]" />
            </div>

            <form onSubmit={handlePasscodeSubmit} className="space-y-3.5">
              <div>
                <label htmlFor="admin-passcode" className="text-xs font-semibold text-[#172B55]">
                  {passcodeConfigured
                    ? 'Administrator Passcode'
                    : 'First-Run Setup: Create Administrator Passcode'}
                </label>
                {!passcodeConfigured && (
                  <p className="mt-1 text-[11px] text-[#172B55]/70">
                    No passcode is configured yet. Set an initial admin passcode (minimum 8 characters) to lock this workspace.
                  </p>
                )}
                <input
                  id="admin-passcode"
                  type="password"
                  required
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter passcode"
                  className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
                />
              </div>

              {!passcodeConfigured && (
                <div>
                  <label
                    htmlFor="admin-passcode-confirm"
                    className="text-xs font-semibold text-[#172B55]"
                  >
                    Confirm Passcode
                  </label>
                  <input
                    id="admin-passcode-confirm"
                    type="password"
                    required
                    value={confirmPasscode}
                    onChange={(e) => setConfirmPasscode(e.target.value)}
                    placeholder="Re-enter passcode"
                    className="mt-1.5 w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#172B55] focus:border-[#1746B8] focus:bg-white focus:outline-none"
                  />
                </div>
              )}

              {(loginError || authError) && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                  {loginError || authError}
                </div>
              )}

              <button
                type="submit"
                disabled={loginBusy}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1746B8] px-4 py-3 text-sm font-semibold text-white hover:bg-[#172B55] transition-colors disabled:opacity-60"
              >
                <KeyRound className="w-4 h-4" />
                <span>
                  {loginBusy
                    ? 'Signing in...'
                    : passcodeConfigured
                      ? 'Unlock Admin Dashboard'
                      : 'Claim & Unlock Admin Dashboard'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const filteredMessages = (data?.messages ?? []).filter((m) => {
    const statusOk = msgStatusFilter === 'all' || m.status === msgStatusFilter;
    const catOk = msgCategoryFilter === 'All' || m.category === msgCategoryFilter;
    const q = msgSearch.trim().toLowerCase();
    const searchOk =
      !q ||
      m.message.toLowerCase().includes(q) ||
      m.country.toLowerCase().includes(q) ||
      m.authorName.toLowerCase().includes(q);
    return statusOk && catOk && searchOk;
  });

  const pendingCount = (data?.messages ?? []).filter((m) => m.status === 'pending').length;

  return (
    <div className="bg-[#F7FAFE] min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Top Bar */}
        <div className="rounded-2xl border border-[#C9DDF5] bg-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1746B8]">
              Project Dignité Administration
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#172B55]">
              Moderation & Content Studio
            </h1>
            <p className="text-xs text-[#172B55]/70 mt-0.5">
              Signed in as {adminUser.email}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {actionNotice && (
              <span className="rounded-lg bg-[#E4F0FC] px-3 py-1.5 text-xs font-medium text-[#1746B8]">
                {actionNotice}
              </span>
            )}
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-4 py-2 text-xs font-semibold text-[#172B55] hover:bg-[#E4F0FC]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'messages', label: `Global Messages (${pendingCount} pending)` },
              { id: 'team', label: `Team (${data?.team.length ?? 0})` },
              { id: 'initiatives', label: `Initiatives (${data?.initiatives.length ?? 0})` },
              { id: 'gallery', label: `Gallery (${data?.gallery.length ?? 0})` },
              { id: 'stories', label: `Stories (${data?.posts.length ?? 0})` },
              { id: 'stats', label: 'Impact Stats' },
              { id: 'enquiries', label: `Enquiries (${data?.contacts.length ?? 0})` },
            ] as { id: AdminTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#1746B8] text-white'
                  : 'bg-white border border-[#C9DDF5] text-[#172B55] hover:bg-[#E4F0FC]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {fetching && !data ? (
          <div className="rounded-2xl border border-[#C9DDF5] bg-white p-12 text-center text-sm text-[#172B55]/70">
            Loading workspace...
          </div>
        ) : (
          <>
            {/* TAB 1: GLOBAL MESSAGES MODERATION */}
            {activeTab === 'messages' && (
              <div className="rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {['pending', 'approved', 'rejected', 'all'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setMsgStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize ${
                          msgStatusFilter === st
                            ? 'bg-[#172B55] text-white'
                            : 'bg-[#F7FAFE] border border-[#C9DDF5] text-[#172B55]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-[#172B55]/50 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={msgSearch}
                        onChange={(e) => setMsgSearch(e.target.value)}
                        placeholder="Search message or country..."
                        className="rounded-lg border border-[#C9DDF5] bg-[#F7FAFE] pl-8 pr-3 py-1.5 text-xs"
                      />
                    </div>
                    <select
                      value={msgCategoryFilter}
                      onChange={(e) => setMsgCategoryFilter(e.target.value)}
                      className="rounded-lg border border-[#C9DDF5] bg-[#F7FAFE] px-2.5 py-1.5 text-xs"
                    >
                      <option value="All">All Categories</option>
                      {[
                        'Kindness',
                        'Equality',
                        'Respect',
                        'Inspiration',
                        'Hope',
                        'Intergenerational Connection',
                        'Personal Experience',
                      ].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {filteredMessages.length === 0 ? (
                  <p className="py-10 text-center text-sm text-[#172B55]/65">
                    No submissions match this moderation filter.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {filteredMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className="rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5 max-w-2xl">
                          <div className="text-xs font-medium text-[#1746B8]">
                            <span>{msg.authorName}</span>
                            <span className="mx-1.5">·</span>
                            <span>
                              {msg.countryFlag} {msg.country}
                            </span>
                            <span className="mx-1.5">·</span>
                            <span>{msg.category}</span>
                            <span className="mx-1.5">·</span>
                            <span className="uppercase text-[11px] font-semibold text-[#172B55]">
                              {msg.status}
                            </span>
                            {msg.isFeatured && (
                              <span className="ml-2 text-[#1746B8]">★ Featured</span>
                            )}
                          </div>
                          <p className="text-sm text-[#172B55]">{msg.message}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {msg.status !== 'approved' && (
                            <button
                              type="button"
                              onClick={async () => {
                                await authedFetch(`/api/admin/messages/${msg.id}`, {
                                  method: 'PATCH',
                                  body: JSON.stringify({ status: 'approved' }),
                                });
                                notify('Message approved and published.');
                                loadOverview();
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#1746B8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#172B55]"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Approve</span>
                            </button>
                          )}

                          {msg.status !== 'rejected' && (
                            <button
                              type="button"
                              onClick={async () => {
                                await authedFetch(`/api/admin/messages/${msg.id}`, {
                                  method: 'PATCH',
                                  body: JSON.stringify({ status: 'rejected', isFeatured: false }),
                                });
                                notify('Message rejected.');
                                loadOverview();
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#C9DDF5] bg-white px-3 py-1.5 text-xs font-semibold text-[#172B55] hover:bg-[#E4F0FC]"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Reject</span>
                            </button>
                          )}

                          {msg.status === 'approved' && (
                            <button
                              type="button"
                              onClick={async () => {
                                await authedFetch(`/api/admin/messages/${msg.id}`, {
                                  method: 'PATCH',
                                  body: JSON.stringify({ isFeatured: !msg.isFeatured }),
                                });
                                notify(
                                  msg.isFeatured
                                    ? 'Removed from featured slot.'
                                    : 'Set as Featured Message of the Week.'
                                );
                                loadOverview();
                              }}
                              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                                msg.isFeatured
                                  ? 'bg-[#172B55] text-white'
                                  : 'border border-[#C9DDF5] bg-white text-[#1746B8]'
                              }`}
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>{msg.isFeatured ? 'Featured' : 'Feature'}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={async () => {
                              await authedFetch(`/api/admin/messages/${msg.id}`, {
                                method: 'DELETE',
                              });
                              notify('Message removed.');
                              loadOverview();
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: TEAM DIRECTORY */}
            {activeTab === 'team' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-4">
                  <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    {editingMember ? `Edit ${editingMember.fullName}` : 'Add Team Member'}
                  </h2>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (editingMember) {
                        await authedFetch(`/api/admin/team/${editingMember.id}`, {
                          method: 'PATCH',
                          body: JSON.stringify(teamForm),
                        });
                        setEditingMember(null);
                        notify('Team profile updated.');
                      } else {
                        await authedFetch('/api/admin/team', {
                          method: 'POST',
                          body: JSON.stringify(teamForm),
                        });
                        notify('Team member added.');
                      }
                      setTeamForm({
                        fullName: '',
                        designation: '',
                        tier: 'member',
                        intro: '',
                        responsibilities: '',
                        instagramHandle: '',
                        photoUrl: '',
                      });
                      loadOverview();
                    }}
                    className="space-y-3"
                  >
                    <input
                      required
                      value={teamForm.fullName}
                      onChange={(e) => setTeamForm({ ...teamForm, fullName: e.target.value })}
                      placeholder="Full name *"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <input
                      value={teamForm.designation}
                      onChange={(e) => setTeamForm({ ...teamForm, designation: e.target.value })}
                      placeholder="Designation (leave blank if unassigned)"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <select
                      value={teamForm.tier}
                      onChange={(e) => setTeamForm({ ...teamForm, tier: e.target.value })}
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    >
                      <option value="leadership">Founders & Leadership</option>
                      <option value="core">Core Team</option>
                      <option value="member">Team Member</option>
                    </select>
                    <textarea
                      rows={2}
                      value={teamForm.intro}
                      onChange={(e) => setTeamForm({ ...teamForm, intro: e.target.value })}
                      placeholder="Short introduction"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={teamForm.responsibilities}
                      onChange={(e) =>
                        setTeamForm({ ...teamForm, responsibilities: e.target.value })
                      }
                      placeholder="Responsibilities"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <input
                      value={teamForm.instagramHandle}
                      onChange={(e) =>
                        setTeamForm({ ...teamForm, instagramHandle: e.target.value })
                      }
                      placeholder="Instagram handle (without @)"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <input
                      value={teamForm.photoUrl}
                      onChange={(e) => setTeamForm({ ...teamForm, photoUrl: e.target.value })}
                      placeholder="Portrait photo URL (optional)"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#1746B8] px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{editingMember ? 'Save Changes' : 'Add Member'}</span>
                      </button>
                      {editingMember && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingMember(null);
                            setTeamForm({
                              fullName: '',
                              designation: '',
                              tier: 'member',
                              intro: '',
                              responsibilities: '',
                              instagramHandle: '',
                              photoUrl: '',
                            });
                          }}
                          className="rounded-xl border border-[#C9DDF5] px-4 py-2 text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                <div className="lg:col-span-7 rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-3">
                  <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    Current Roster
                  </h2>
                  {(data?.team ?? []).map((member) => (
                    <div
                      key={member.id}
                      className="rounded-xl border border-[#E4F0FC] bg-[#F7FAFE] p-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#172B55]">
                          {member.fullName}{' '}
                          {member.designation && (
                            <span className="font-normal text-[#1746B8]">
                              — {member.designation}
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-[#172B55]/65 capitalize">{member.tier}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingMember(member);
                            setTeamForm({
                              fullName: member.fullName,
                              designation: member.designation,
                              tier: member.tier,
                              intro: member.intro,
                              responsibilities: member.responsibilities,
                              instagramHandle: member.instagramHandle,
                              photoUrl: member.photoUrl,
                            });
                          }}
                          className="rounded-lg border border-[#C9DDF5] bg-white px-3 py-1 text-xs font-medium text-[#1746B8]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await authedFetch(`/api/admin/team/${member.id}`, {
                              method: 'DELETE',
                            });
                            notify('Team member removed.');
                            loadOverview();
                          }}
                          className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: INITIATIVES */}
            {activeTab === 'initiatives' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-4">
                  <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    Add Initiative
                  </h2>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await authedFetch('/api/admin/initiatives', {
                        method: 'POST',
                        body: JSON.stringify(initForm),
                      });
                      notify('Initiative added.');
                      setInitForm({
                        ...initForm,
                        title: '',
                        description: '',
                        objective: '',
                        targetCommunity: '',
                        outcomes: '',
                      });
                      loadOverview();
                    }}
                    className="space-y-3"
                  >
                    <input
                      required
                      value={initForm.title}
                      onChange={(e) => setInitForm({ ...initForm, title: e.target.value })}
                      placeholder="Initiative title *"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <select
                      value={initForm.category}
                      onChange={(e) => setInitForm({ ...initForm, category: e.target.value })}
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    >
                      {[
                        'Intergenerational Engagement',
                        'Child Welfare and Empowerment',
                        'Elderly Care and Companionship',
                        'Community Service',
                        'Health and Well-being',
                        'Awareness and Inclusion',
                        'Youth Volunteering',
                      ].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <input
                      value={initForm.status}
                      onChange={(e) => setInitForm({ ...initForm, status: e.target.value })}
                      placeholder="Status (e.g. Upcoming / Planning, Active, Completed)"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <textarea
                      required
                      rows={3}
                      value={initForm.description}
                      onChange={(e) => setInitForm({ ...initForm, description: e.target.value })}
                      placeholder="Description *"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <input
                      required
                      value={initForm.objective}
                      onChange={(e) => setInitForm({ ...initForm, objective: e.target.value })}
                      placeholder="Objective *"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <input
                      required
                      value={initForm.targetCommunity}
                      onChange={(e) =>
                        setInitForm({ ...initForm, targetCommunity: e.target.value })
                      }
                      placeholder="Target community *"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <input
                      value={initForm.outcomes}
                      onChange={(e) => setInitForm({ ...initForm, outcomes: e.target.value })}
                      placeholder="Verified outcomes (if any)"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <input
                      value={initForm.imageUrl}
                      onChange={(e) => setInitForm({ ...initForm, imageUrl: e.target.value })}
                      placeholder="Photograph URL"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1746B8] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Save Initiative</span>
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-3">
                  <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    All Initiatives
                  </h2>
                  {(data?.initiatives ?? []).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#E4F0FC] bg-[#F7FAFE] p-4 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#172B55]">{item.title}</p>
                        <p className="text-xs text-[#1746B8]">
                          {item.category} · {item.status}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Change status for ${item.title}`}
                          value={item.status}
                          onChange={async (e) => {
                            await authedFetch(`/api/admin/initiatives/${item.id}`, {
                              method: 'PATCH',
                              body: JSON.stringify({ status: e.target.value }),
                            });
                            notify('Initiative status updated.');
                            loadOverview();
                          }}
                          className="rounded-lg border border-[#C9DDF5] bg-white px-2.5 py-1 text-xs"
                        >
                          <option value="Upcoming / Planning">Upcoming / Planning</option>
                          <option value="In Preparation">In Preparation</option>
                          <option value="Active">Active</option>
                          <option value="Completed">Completed</option>
                        </select>
                        <button
                          type="button"
                          onClick={async () => {
                            await authedFetch(`/api/admin/initiatives/${item.id}`, {
                              method: 'DELETE',
                            });
                            notify('Initiative removed.');
                            loadOverview();
                          }}
                          className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: GALLERY */}
            {activeTab === 'gallery' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-4">
                  <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    Add Gallery Item
                  </h2>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await authedFetch('/api/admin/gallery', {
                        method: 'POST',
                        body: JSON.stringify(galleryForm),
                      });
                      notify('Gallery moment added.');
                      setGalleryForm({
                        ...galleryForm,
                        title: '',
                        caption: '',
                        mediaUrl: '',
                        eventName: '',
                        eventDate: '',
                      });
                      loadOverview();
                    }}
                    className="space-y-3"
                  >
                    <input
                      required
                      value={galleryForm.title}
                      onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                      placeholder="Title *"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <select
                      value={galleryForm.category}
                      onChange={(e) =>
                        setGalleryForm({ ...galleryForm, category: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    >
                      {[
                        'Our Team',
                        'Community Engagement',
                        'Events',
                        'Initiatives',
                        'Awareness Campaigns',
                        'Behind the Scenes',
                        'Special Moments',
                      ].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <select
                      value={galleryForm.mediaType}
                      onChange={(e) =>
                        setGalleryForm({ ...galleryForm, mediaType: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    >
                      <option value="image">Photograph</option>
                      <option value="video">Video</option>
                    </select>
                    <input
                      required
                      value={galleryForm.mediaUrl}
                      onChange={(e) =>
                        setGalleryForm({ ...galleryForm, mediaUrl: e.target.value })
                      }
                      placeholder="Image or Video URL *"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={galleryForm.caption}
                      onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                      placeholder="Caption"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <input
                      value={galleryForm.eventName}
                      onChange={(e) =>
                        setGalleryForm({ ...galleryForm, eventName: e.target.value })
                      }
                      placeholder="Event name (optional)"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <input
                      value={galleryForm.eventDate}
                      onChange={(e) =>
                        setGalleryForm({ ...galleryForm, eventDate: e.target.value })
                      }
                      placeholder="Date label (optional)"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1746B8] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to Gallery</span>
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-3">
                  <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    Gallery Items
                  </h2>
                  {(data?.gallery ?? []).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#E4F0FC] bg-[#F7FAFE] p-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#172B55]">{item.title}</p>
                        <p className="text-xs text-[#1746B8]">
                          {item.category} · {item.mediaType}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await authedFetch(`/api/admin/gallery/${item.id}`, {
                            method: 'DELETE',
                          });
                          notify('Gallery item removed.');
                          loadOverview();
                        }}
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: STORIES & BLOG */}
            {activeTab === 'stories' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-4">
                  <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    Publish Story
                  </h2>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await authedFetch('/api/admin/blog', {
                        method: 'POST',
                        body: JSON.stringify(blogForm),
                      });
                      notify('Story published.');
                      setBlogForm({
                        ...blogForm,
                        title: '',
                        excerpt: '',
                        content: '',
                      });
                      loadOverview();
                    }}
                    className="space-y-3"
                  >
                    <input
                      required
                      value={blogForm.title}
                      onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                      placeholder="Article title *"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <select
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    >
                      {[
                        'Stories of Kindness',
                        'Intergenerational Connections',
                        'Equality and Inclusion',
                        'Community Impact',
                        'Youth Perspectives',
                        'Awareness and Education',
                        'Dignité Updates',
                        'Volunteer Experiences',
                      ].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <input
                      value={blogForm.author}
                      onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                      placeholder="Author"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <input
                      value={blogForm.coverImageUrl}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, coverImageUrl: e.target.value })
                      }
                      placeholder="Cover image URL"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={blogForm.excerpt}
                      onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                      placeholder="Short introduction"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <textarea
                      required
                      rows={5}
                      value={blogForm.content}
                      onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                      placeholder="Article body (separate paragraphs with blank lines) *"
                      className="w-full rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#1746B8] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Publish Article</span>
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-3">
                  <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    Published Stories
                  </h2>
                  {(data?.posts ?? []).map((post) => (
                    <div
                      key={post.id}
                      className="rounded-xl border border-[#E4F0FC] bg-[#F7FAFE] p-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#172B55]">{post.title}</p>
                        <p className="text-xs text-[#1746B8]">
                          {post.category} · {post.author}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await authedFetch(`/api/admin/blog/${post.id}`, {
                            method: 'DELETE',
                          });
                          notify('Story deleted.');
                          loadOverview();
                        }}
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: IMPACT STATS */}
            {activeTab === 'stats' && (
              <div className="rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-5">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                    Verified Impact Statistics
                  </h2>
                  <p className="text-xs text-[#172B55]/75 mt-1">
                    Enter verified figures as they become confirmed, or keep as placeholder until verified.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(data?.stats ?? []).map((stat) => (
                    <StatEditorCard
                      key={stat.statKey}
                      stat={stat}
                      onSave={async (payload) => {
                        await authedFetch(`/api/admin/stats/${stat.statKey}`, {
                          method: 'PATCH',
                          body: JSON.stringify(payload),
                        });
                        notify(`Updated ${stat.label}.`);
                        loadOverview();
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* TAB 7: ENQUIRIES */}
            {activeTab === 'enquiries' && (
              <div className="rounded-2xl border border-[#C9DDF5] bg-white p-6 space-y-4">
                <h2 className="font-editorial text-2xl font-semibold text-[#172B55]">
                  Contact & Participation Enquiries
                </h2>
                {(data?.contacts ?? []).length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#172B55]/65">
                    No enquiries received yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {(data?.contacts ?? []).map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl border border-[#E4F0FC] bg-[#F7FAFE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-[#1746B8]">
                            {c.enquiryType} · {c.name} ({c.email})
                            {c.organization ? ` · ${c.organization}` : ''}
                          </p>
                          <p className="text-sm text-[#172B55]">{c.message}</p>
                        </div>
                        <select
                          value={c.status}
                          onChange={async (e) => {
                            await authedFetch(`/api/admin/contact/${c.id}`, {
                              method: 'PATCH',
                              body: JSON.stringify({ status: e.target.value }),
                            });
                            notify('Enquiry status updated.');
                            loadOverview();
                          }}
                          className="rounded-lg border border-[#C9DDF5] bg-white px-3 py-1.5 text-xs shrink-0"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="archived">Archived</option>
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const StatEditorCard: React.FC<{
  stat: SiteStat;
  onSave: (payload: { value: number | null; isPlaceholder: boolean; suffix: string }) => Promise<void>;
}> = ({ stat, onSave }) => {
  const [value, setValue] = useState(stat.value !== null ? String(stat.value) : '');
  const [isPlaceholder, setIsPlaceholder] = useState(stat.isPlaceholder);
  const [suffix, setSuffix] = useState(stat.suffix);
  const [saving, setSaving] = useState(false);

  return (
    <div className="rounded-xl border border-[#C9DDF5] bg-[#F7FAFE] p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-editorial text-lg font-semibold text-[#172B55]">{stat.label}</h3>
        <label className="inline-flex items-center gap-1.5 text-xs text-[#172B55]">
          <input
            type="checkbox"
            checked={isPlaceholder}
            onChange={(e) => setIsPlaceholder(e.target.checked)}
          />
          <span>Pending placeholder</span>
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <input
          type="number"
          min={0}
          disabled={isPlaceholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Verified number"
          className="rounded-lg border border-[#C9DDF5] bg-white px-3 py-2 text-xs disabled:opacity-50"
        />
        <input
          type="text"
          maxLength={10}
          value={suffix}
          onChange={(e) => setSuffix(e.target.value)}
          placeholder="Suffix (e.g. +)"
          className="rounded-lg border border-[#C9DDF5] bg-white px-3 py-2 text-xs"
        />
      </div>
      <button
        type="button"
        disabled={saving}
        onClick={async () => {
          setSaving(true);
          try {
            await onSave({
              value: isPlaceholder || value === '' ? null : Number(value),
              isPlaceholder,
              suffix,
            });
          } finally {
            setSaving(false);
          }
        }}
        className="rounded-lg bg-[#1746B8] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#172B55]"
      >
        {saving ? 'Saving...' : 'Save Statistic'}
      </button>
    </div>
  );
};
