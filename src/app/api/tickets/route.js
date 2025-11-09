export async function GET() {
  const tickets = [
    {
      id: 't-1031',
      title: 'Cannot log into Epic account',
      description: 'Player gets “Invalid credentials” despite correct password after 2FA.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-06T14:05:00Z'
    },
    {
      id: 't-1032',
      title: 'V-Bucks not credited after purchase',
      description: '1,000 V-Bucks bought via PayPal, balance unchanged.',
      priority: 'High',
      status: 'In Progress',
      assignee: 'Steph',
      updatedAt: '2025-11-07T10:12:00Z'
    },
    {
      id: 't-1033',
      title: 'Stuck on Connecting screen',
      description: 'Game remains on “Connecting” after selecting Battle Royale.',
      priority: 'Critical',
      status: 'Open',
      assignee: 'Lukane',
      updatedAt: '2025-11-08T09:30:00Z'
    },
    {
      id: 't-1034',
      title: 'Cross-play not working with friends',
      description: 'Xbox and PC party invites fail with “Not eligible for cross-platform.”',
      priority: 'Medium',
      status: 'On Hold',
      assignee: 'Priya',
      updatedAt: '2025-11-05T18:21:00Z'
    },
    {
      id: 't-1035',
      title: 'Skins missing after merge',
      description: 'Locker items from old account not appearing after account merge.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-09T03:05:00Z'
    },
    {
      id: 't-1036',
      title: 'Voice chat not detected',
      description: 'Mic works in other apps but not in Fortnite parties.',
      priority: 'Medium',
      status: 'Open',
      assignee: 'Hutch',
      updatedAt: '2025-11-06T16:00:00Z'
    },
    {
      id: 't-1037',
      title: 'Item Shop purchase failed',
      description: 'Player charged but received error; cosmetic not unlocked.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-07T04:45:00Z'
    },
    {
      id: 't-1038',
      title: 'Competitive Arena points not updating',
      description: 'Hype points unchanged after multiple matches.',
      priority: 'Low',
      status: 'Open',
      assignee: 'Marco',
      updatedAt: '2025-11-08T08:15:00Z'
    },
    {
      id: 't-1039',
      title: 'Parental controls blocking matchmaking',
      description: 'Teen account cannot ready up; parental setting suspected.',
      priority: 'Medium',
      status: 'Resolved',
      assignee: 'Morgan',
      updatedAt: '2025-11-05T10:05:00Z'
    },
    {
      id: 't-1040',
      title: 'Game crashes on DirectX 12',
      description: 'PC crashes after lobby with DX12; DX11 works but stutters.',
      priority: 'Critical',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-09T02:40:00Z'
    },
    {
      id: 't-1041',
      title: 'Creator code payout delayed',
      description: 'Support-A-Creator earnings not posted this cycle.',
      priority: 'Medium',
      status: 'On Hold',
      assignee: 'Sam',
      updatedAt: '2025-11-06T13:45:00Z'
    },
    {
      id: 't-1042',
      title: 'Refund token missing',
      description: 'Last refund token disappeared after canceling a request.',
      priority: 'Medium',
      status: 'Open',
      assignee: 'Steph',
      updatedAt: '2025-11-07T05:55:00Z'
    },
    {
      id: 't-1043',
      title: 'Long queue times for Ranked Zero Build',
      description: 'Players in Platinum+ see 10–15 minute matchmaking in evenings.',
      priority: 'Low',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-08T09:30:00Z'
    },
    {
      id: 't-1044',
      title: 'Achievements not tracking',
      description: 'Weekly milestone progress stuck at 0%.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'Sam',
      updatedAt: '2025-11-09T09:05:00Z'
    },
    {
      id: 't-1045',
      title: 'Split-screen desync on console',
      description: 'Second player rubber-bands and UI overlaps.',
      priority: 'High',
      status: 'Open',
      assignee: 'Priya',
      updatedAt: '2025-11-09T08:25:00Z'
    }
  ];
  return Response.json(tickets);
}