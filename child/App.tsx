import React, { useMemo, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import {
  Bell,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Edit3,
  Flower2,
  Heart,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Mic,
  MoreHorizontal,
  Play,
  Plus,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  UserPlus,
  Users,
  type LucideIcon,
} from 'lucide-react-native';

const img = {
  homeGrandpa: require('./assets/generated/avatar_grandpa.png'),
  homeGrandma: require('./assets/generated/avatar_grandma.png'),
  homeWaipo: require('./assets/generated/avatar_aunt.png'),
  homeWang: require('./assets/generated/avatar_grandma.png'),
  homeWalk: require('./assets/generated/walk_story.png'),
  familyXiaomei: require('./assets/generated/avatar_xiaomei.png'),
  familyGrandpa: require('./assets/generated/avatar_grandpa.png'),
  familyWang: require('./assets/generated/avatar_aunt.png'),
  familyGrandma: require('./assets/generated/avatar_grandma.png'),
  familyPhoto: require('./assets/generated/family_photo.png'),
  familyAutumn: require('./assets/generated/activity_garden.png'),
  treeGrandma: require('./assets/generated/avatar_grandma.png'),
  treeGrandpa: require('./assets/generated/avatar_grandpa.png'),
  treeWang: require('./assets/generated/avatar_aunt.png'),
  treeXiaomei: require('./assets/generated/avatar_xiaomei.png'),
  treeKid: require('./assets/generated/avatar_child.png'),
  exploreTaiji: require('./assets/generated/activity_taiji.png'),
  exploreCalligraphy: require('./assets/generated/activity_calligraphy.png'),
  explorePhone: require('./assets/generated/course_phone.png'),
  exploreGarden: require('./assets/generated/activity_garden.png'),
  memoryBaby: require('./assets/generated/memory_baby.png'),
  memorySewing: require('./assets/generated/memory_sewing.png'),
  memoryOpera: require('./assets/generated/memory_opera.png'),
  memorySewing2: require('./assets/generated/activity_garden.png'),
  memoryConsult: require('./assets/generated/memory_craft.png'),
  frameLiveSchool: require('./assets/generated/frame_live_school.png'),
};

const c = {
  bg: '#FBF8F0',
  text: '#3E372F',
  sub: '#8B8278',
  line: '#ECE4D9',
  card: '#FFFDF9',
  primary: '#D89C61',
  primaryDark: '#B97945',
  chip: '#F7E7D6',
  green: '#34C759',
  dark: '#473E32',
};

type Tab = 'home' | 'family' | 'letter' | 'memory' | 'profile';
type Route = 'main' | 'story' | 'care' | 'tree' | 'explore' | 'elderWorks' | 'drafts';

type Elder = {
  name: string;
  relation: string;
  city: string;
  avatar: ImageSourcePropType;
  state: string;
  dot: string;
  landings: string[];
  insight: string;
  log: string;
};

const elders: Elder[] = [
  {
    name: '陈建国',
    relation: '爷爷',
    city: '北京',
    avatar: img.homeGrandpa,
    state: '刚散步',
    dot: c.green,
    landings: ['已提醒散步后补水', '已提醒 14:00 降压药', '已同步今日步数 3200 步'],
    insight: 'AI洞察：爷爷今天运动节奏稳定，适合晚饭后收到一条轻松语音问候。',
    log: '李阿姨上传：血压 126/78，早餐七成，情绪稳定。',
  },
  {
    name: '张奶奶',
    relation: '奶奶',
    city: '广州',
    avatar: img.homeGrandma,
    state: '晒太阳中',
    dot: '#F4A640',
    landings: ['已提醒上午晒太阳', '已提醒午餐少盐', '已把家庭照片送到相框'],
    insight: 'AI洞察：奶奶听完家书后心情更好，建议保留照片和语音组合的关怀方式。',
    log: '王护工上传：午餐八成，饭后散步 12 分钟。',
  },
  {
    name: '王阿姨',
    relation: '外婆',
    city: '杭州',
    avatar: img.homeWaipo,
    state: '午休中',
    dot: '#B7B7B7',
    landings: ['已提醒午休勿扰', '已同步血压正常', '已建议晚间改发语音留言'],
    insight: 'AI洞察：外婆今天午休偏长，晚间关怀建议轻一点，避免打扰作息。',
    log: '李阿姨上传：午休中，今日饮水 900ml。',
  },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [route, setRoute] = useState<Route>('main');
  const [selected, setSelected] = useState(elders[0]);
  const [storyStartIndex, setStoryStartIndex] = useState(0);

  const title = useMemo(() => {
    if (route === 'care') return `${selected.relation}关怀内容`;
    if (route === 'tree') return '家庭树';
    if (route === 'explore') return '共同探索';
    if (route === 'elderWorks') return '长辈作品';
    if (route === 'drafts') return '共创草稿箱';
    if (tab === 'home') return '拾光';
    if (tab === 'family') return '家庭空间';
    if (tab === 'letter') return '家书';
    if (tab === 'profile') return '我的';
    return '拾光记';
  }, [route, selected.relation, tab]);

  const go = (next: Tab) => {
    setTab(next);
    setRoute('main');
  };

  if (route === 'story') {
    return <StoryView initialPerson={storyStartIndex} onClose={() => setRoute('main')} />;
  }

  if (tab === 'memory' && route === 'main') {
    return <LandscapeMemory tab={tab} go={go} openWorks={() => setRoute('elderWorks')} openDrafts={() => setRoute('drafts')} />;
  }

  return (
    <SafeAreaView style={styles.shell}>
      <StatusBar style="dark" />
      <View style={styles.phone}>
        <StatusHeader />
        <View style={styles.header}>
          <View style={[styles.row, styles.headerTitleRow]}>
            {route !== 'main' ? (
              <Pressable style={styles.roundIcon} onPress={() => setRoute('main')}>
                <ChevronLeft size={20} color={c.text} />
              </Pressable>
            ) : null}
            <Text style={styles.title} numberOfLines={1}>{title}</Text>
          </View>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentPad} showsVerticalScrollIndicator={false}>
          {route === 'main' && tab === 'home' ? (
            <HomePage
              onStory={(index) => {
                setStoryStartIndex(index);
                setRoute('story');
              }}
              onExplore={() => setRoute('explore')}
              onCare={(elder) => {
                setSelected(elder);
                setRoute('care');
              }}
            />
          ) : null}
          {route === 'main' && tab === 'family' ? <FamilySpacePage onTree={() => setRoute('tree')} /> : null}
          {route === 'main' && tab === 'letter' ? <LetterPage /> : null}
          {route === 'main' && tab === 'profile' ? <ProfilePage /> : null}
          {route === 'care' ? <CarePage elder={selected} /> : null}
          {route === 'tree' ? <FamilyTreePage /> : null}
          {route === 'explore' ? <ExplorePage /> : null}
          {route === 'elderWorks' ? <ElderWorksPage /> : null}
          {route === 'drafts' ? <DraftsPage /> : null}
        </ScrollView>
        <BottomNav tab={tab} go={go} />
      </View>
    </SafeAreaView>
  );
}

function StatusHeader() {
  return (
    <View style={styles.status}>
      <Text style={styles.statusText}>09:41</Text>
      <View style={styles.statusDots}>
        <View style={styles.signal} />
        <View style={styles.signal} />
      </View>
    </View>
  );
}

function HomePage({
  onStory,
  onCare,
  onExplore,
}: {
  onStory: (index: number) => void;
  onCare: (elder: Elder) => void;
  onExplore: () => void;
}) {
  return (
    <View style={styles.stack}>
      <View>
        <Text style={styles.h2}>长辈动态</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storyList}>
          {[
            { label: '爷爷', avatar: img.homeGrandpa, state: '刚散步', dot: c.green, fresh: true },
            { label: '奶奶', avatar: img.homeGrandma, state: '晒太阳中', dot: '#F4A640' },
            { label: '外婆', avatar: img.homeWaipo, state: '刚更新', dot: c.green },
            { label: '王阿姨', avatar: img.homeWang, state: '午后茶点', dot: '#BEBEBE' },
          ].map((item, index) => (
            <Pressable key={item.label} style={styles.storyItem} onPress={() => onStory(index)}>
              <View style={styles.igRing}>
                <Image source={item.avatar} style={styles.storyPic} />
              </View>
              {item.fresh ? <Text style={styles.storyFresh}>新</Text> : null}
              <Text style={styles.storyLabel}>{item.label}</Text>
              <View style={styles.microRow}>
                <View style={[styles.dot, { backgroundColor: item.dot }]} />
                <Text style={styles.storyState}>{item.state}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.whitePanel}>
        <View style={styles.panelHead}>
          <View>
            <Text style={styles.h2}>长辈状态总览</Text>
          </View>
          <Text style={styles.link}>左右滑动</Text>
        </View>
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} contentContainerStyle={styles.elderCards}>
          {elders.map((elder) => (
            <View key={elder.name} style={styles.elderCard}>
              <View style={styles.elderTop}>
                <View style={styles.elderAvatarFrame}>
                  <Image source={elder.avatar} style={styles.elderAvatar} />
                </View>
                <View style={styles.flex}>
                  <Text style={styles.elderName}>{elder.relation} · {elder.name}</Text>
                  <View style={styles.microRow}>
                    <View style={[styles.dot, { backgroundColor: elder.dot }]} />
                    <Text style={styles.muted}>{elder.city} · {elder.state}</Text>
                  </View>
                </View>
                <Pressable style={styles.viewAll} onPress={() => onCare(elder)}>
                  <Text style={styles.viewAllText}>查看全部</Text>
                  <ChevronRight size={14} color={c.primaryDark} />
                </Pressable>
              </View>
              <Text style={styles.blockLabel}>最新关怀落地</Text>
              {elder.landings.map((landing) => (
                <View key={landing} style={styles.careLine}>
                  <Check size={13} color={c.green} />
                  <Text style={styles.careText}>{landing}</Text>
                </View>
              ))}
              <View style={styles.aiInsight}>
                <Sparkles size={16} color={c.primaryDark} />
                <Text style={styles.aiText}>{elder.insight}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
        <Pressable style={styles.overviewQuickRow} onPress={() => onCare(elders[0])}>
          <View style={styles.overviewQuickIcon}>
            <ClipboardList size={20} color={c.primaryDark} />
          </View>
          <View style={styles.flex}>
            <View style={styles.row}>
              <Text style={styles.h3}>护工照护日志已更新</Text>
              <Text style={styles.orangeTiny}>C端甄选</Text>
            </View>
            <Text style={styles.muted}>李阿姨上传了今日血压数据与饮食情况</Text>
          </View>
          <ChevronRight size={18} color={c.primaryDark} />
        </Pressable>
        <Pressable style={styles.overviewQuickRow} onPress={onExplore}>
          <View style={styles.overviewQuickIcon}>
            <Sun size={20} color={c.primaryDark} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.h3}>共同探索</Text>
            <Text style={styles.muted}>看看长辈最近报名了什么，也一起发现新的兴趣</Text>
          </View>
          <ChevronRight size={18} color={c.primaryDark} />
        </Pressable>
      </View>

      <View style={styles.frameStandaloneCard}>
        <FrameLivePreview />
        <View style={styles.frameAssistFooter}>
          <View style={styles.row}>
            <View style={styles.assistIconSmall}>
              <Bell size={20} color={c.primaryDark} />
            </View>
            <Text style={styles.frameAssistTitle}>当前相框画面</Text>
          </View>
          <Pressable style={styles.assistButtonCompact}>
            <Text style={styles.assistButtonText}>开始协助</Text>
            <ChevronRight size={18} color="#fff" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function FrameLivePreview() {
  return (
    <LinearGradient colors={['#8A572E', '#D3A26C', '#7B4826']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.woodFrame}>
      <View style={styles.woodInner}>
        <View style={styles.liveScreen}>
          <View style={styles.liveMain}>
            <Image source={img.frameLiveSchool} style={styles.livePhoto} />
            <View style={styles.liveWeather}>
              <Text style={styles.liveTime}>21:22</Text>
              <Text style={styles.liveCity}>☀ 深圳 24°C</Text>
            </View>
            <View style={styles.liveMail}>
              <Mail size={21} color="#fff" />
              <Text style={styles.liveMailBadge}>4</Text>
            </View>
            <View style={styles.liveCaption}>
              <Image source={img.treeKid} style={styles.liveAvatar} />
              <View style={styles.flex}>
                <Text style={styles.liveKin}>外孙</Text>
                <Text style={styles.liveCaptionText}>小旭今天跑步拿了第一名，老师帮忙拍了视频，他说一定要先发给姥姥看。</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

function CarePage({ elder }: { elder: Elder }) {
  return (
    <View style={styles.stack}>
      <View style={styles.whitePanel}>
        <View style={styles.elderTop}>
          <View style={styles.careAvatarFrame}>
            <Image source={elder.avatar} style={styles.careAvatar} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.elderName}>{elder.relation} · 全部关怀内容</Text>
            <Text style={styles.muted}>可查看/编辑，该页用于给家人确认关怀落地</Text>
          </View>
          <Edit3 size={18} color={c.primaryDark} />
        </View>
      </View>
      {[...elder.landings, elder.log, '下次建议：今晚 19:30 发一段 20 秒语音'].map((item, index) => (
        <View key={item} style={styles.editRow}>
          <Text style={styles.editIndex}>{index + 1}</Text>
          <View style={styles.flex}>
            <Text style={styles.editTitle}>{item}</Text>
            <Text style={styles.muted}>{index < 3 ? '已落地' : '可编辑补充'}</Text>
          </View>
          <Edit3 size={16} color={c.sub} />
        </View>
      ))}
      <View style={styles.noteBox}>
        <ShieldCheck size={18} color={c.green} />
        <Text style={styles.paragraph}>用“已提醒用药”而非“已用药”，避免把实际执行责任归到系统。</Text>
      </View>
    </View>
  );
}

const storyPeople = [
  {
    name: '爷爷',
    avatar: img.homeGrandpa,
    stories: [
      {
        time: '10分钟前',
        image: img.homeWalk,
        title: '小区散步视频已更新',
        desc: '爷爷今天走到银杏路口，AI已剪出适合家人看的短动态。',
      },
      {
        time: '刚刚',
        image: img.familyPhoto,
        title: '家庭照片已送到相框',
        desc: '小旭捡贝壳的照片已同步到客厅相框，晚饭后会自动播放。',
      },
    ],
  },
  {
    name: '奶奶',
    avatar: img.homeGrandma,
    stories: [
      {
        time: '25分钟前',
        image: img.exploreGarden,
        title: '晒太阳后心情不错',
        desc: '已提醒上午晒太阳，建议今晚发一段孩子的语音问候。',
      },
      {
        time: '今天',
        image: img.exploreCalligraphy,
        title: '书法活动已报名',
        desc: '奶奶报名了社区春季书法交流会，家人可代查看详情。',
      },
    ],
  },
  {
    name: '外婆',
    avatar: img.homeWaipo,
    stories: [
      {
        time: '刚更新',
        image: img.exploreTaiji,
        title: '晨练课程推荐',
        desc: 'AI推荐了轻量太极活动，适合和家人一起报名。',
      },
      {
        time: '午后',
        image: img.explorePhone,
        title: '手机防诈骗课',
        desc: '适合家人陪同学习，课程内容会同步到家庭空间。',
      },
    ],
  },
  {
    name: '王阿姨',
    avatar: img.homeWang,
    stories: [
      {
        time: '下午',
        image: img.memoryConsult,
        title: '照护日志已上传',
        desc: '今日饮水和午休记录已同步，守望亲属可查看。',
      },
    ],
  },
];

function StoryView({ initialPerson, onClose }: { initialPerson: number; onClose: () => void }) {
  const [personIndex, setPersonIndex] = useState(initialPerson);
  const [storyIndex, setStoryIndex] = useState(0);
  const [pageWidth, setPageWidth] = useState(402);
  const scrollRef = React.useRef<ScrollView>(null);

  const goPerson = (nextIndex: number) => {
    const bounded = Math.max(0, Math.min(storyPeople.length - 1, nextIndex));
    setPersonIndex(bounded);
    setStoryIndex(0);
    scrollRef.current?.scrollTo({ x: bounded * pageWidth, animated: true });
  };

  const nextStory = () => {
    const person = storyPeople[personIndex];
    if (storyIndex < person.stories.length - 1) {
      setStoryIndex(storyIndex + 1);
      return;
    }
    if (personIndex < storyPeople.length - 1) {
      goPerson(personIndex + 1);
    } else {
      onClose();
    }
  };

  const prevStory = () => {
    if (storyIndex > 0) {
      setStoryIndex(storyIndex - 1);
      return;
    }
    if (personIndex > 0) {
      goPerson(personIndex - 1);
    }
  };

  return (
    <SafeAreaView style={styles.storyShell}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#17130F', '#6F4526']}
        style={styles.storyFull}
        onLayout={(event) => setPageWidth(event.nativeEvent.layout.width)}
      >
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          contentOffset={{ x: initialPerson * pageWidth, y: 0 }}
          onMomentumScrollEnd={(event) => {
            const next = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
            if (next !== personIndex) {
              setPersonIndex(next);
              setStoryIndex(0);
            }
          }}
          style={styles.storyPager}
        >
          {storyPeople.map((person, index) => {
            const activeStory = index === personIndex ? storyIndex : 0;
            const story = person.stories[activeStory];
            return (
              <View key={person.name} style={[styles.storyPage, { width: pageWidth }]}>
                <View style={styles.storyProgressRow}>
                  {person.stories.map((item, itemIndex) => (
                    <View key={`${person.name}-${item.title}`} style={styles.storyProgress}>
                      <View style={[styles.storyProgressOn, itemIndex <= activeStory ? styles.storyProgressVisible : null]} />
                    </View>
                  ))}
                </View>
                <View style={styles.storyTop}>
                  <View style={styles.row}>
                    <Image source={person.avatar} style={styles.smallAvatar} />
                    <Text style={styles.storyWhite}>{person.name} · {story.time}</Text>
                  </View>
                  <Pressable onPress={onClose}>
                    <ChevronDown size={30} color="#fff" />
                  </Pressable>
                </View>
                <Pressable style={styles.storyTapArea} onPress={nextStory}>
                  <Image source={story.image} style={styles.storyPhoto} />
                  <Pressable style={styles.storyLeftTap} onPress={prevStory} />
                </Pressable>
                <View style={styles.storyCopy}>
                  <Text style={styles.storyTitle}>{story.title}</Text>
                  <Text style={styles.storyDesc}>{story.desc}</Text>
                  <View style={styles.row}>
                    <Reaction Icon={Heart} label="关心" />
                    <Reaction Icon={MessageCircle} label="回复" />
                  </View>
                </View>
              </View>
            );
          })}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function FamilySpacePage({ onTree }: { onTree: () => void }) {
  return (
    <View style={styles.stack}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.memberStrip}>
        <MemberCard active name="小美" meta="深圳 · 晴 26°C" source={img.familyXiaomei} />
        <MemberCard name="陈建国" meta="北京 · 晴 18°C" source={img.familyGrandpa} />
        <MemberCard name="王阿姨" meta="杭州 · 多云 22°C" source={img.familyWang} />
        <MemberCard name="张奶奶" meta="广州 · 晴 28°C" source={img.familyGrandma} />
        <Pressable style={styles.moreMembers} onPress={onTree}>
          <ChevronDown size={24} color={c.dark} />
          <Text style={styles.moreText}>查看家庭树</Text>
        </Pressable>
      </ScrollView>
      <Post
        latest
        author="小美"
        time="今天 10:30 · 深圳"
        avatar={img.familyXiaomei}
        title="小旭在海边给您捡了贝壳"
        text="他说要亲手带回家送给姥姥。"
        photo={img.familyPhoto}
      />
      <Post
        author="陈建国"
        time="昨天 18:45 · 北京"
        avatar={img.familyGrandpa}
        title="伦敦的公园秋色真美"
        text="散步时想起奶奶喜欢枫叶，拍了几张给您看～"
        photo={img.familyAutumn}
      />
    </View>
  );
}

function MemberCard({ active, name, meta, source }: { active?: boolean; name: string; meta: string; source: ImageSourcePropType }) {
  return (
    <View style={[styles.memberCard, active ? styles.memberActive : null]}>
      <Image source={source} style={styles.memberAvatar} />
      <Text style={styles.memberName}>{name}</Text>
      <Text style={styles.memberMeta}>{meta}</Text>
    </View>
  );
}

function Post({
  latest,
  author,
  time,
  avatar,
  title,
  text,
  photo,
}: {
  latest?: boolean;
  author: string;
  time: string;
  avatar: ImageSourcePropType;
  title: string;
  text: string;
  photo: ImageSourcePropType;
}) {
  return (
    <View style={styles.post}>
      <View style={styles.panelHead}>
        <View style={styles.row}>
          <Image source={avatar} style={styles.smallAvatar} />
          <View>
            <Text style={styles.postAuthor}>{author}</Text>
            <Text style={styles.muted}>{time}</Text>
          </View>
        </View>
        <View style={styles.row}>
          {latest ? <Text style={styles.greenBadge}>最新一条</Text> : null}
          <MoreHorizontal size={22} color={c.dark} />
        </View>
      </View>
      <View style={styles.voiceFirst}>
        <Mic size={16} color={c.primaryDark} />
        <View style={styles.wave} />
        <Text style={styles.voiceText}>附语音 15"</Text>
      </View>
      <Text style={styles.postTitle}>{title}</Text>
      <Text style={styles.postText}>{text}</Text>
      <Image source={photo} style={styles.postPhoto} />
      <View style={styles.postFoot}>
        <Reaction Icon={Heart} label="12 赞" />
        <Reaction Icon={Flower2} label="送花" />
        <Reaction Icon={Sun} label="家庭回应" />
        <Pressable style={styles.reply}>
          <Text style={styles.replyText}>去回复</Text>
        </Pressable>
      </View>
    </View>
  );
}

function FamilyTreePage() {
  return (
    <View style={styles.stack}>
      <Text style={styles.pageSub}>查看家人关系与成员分布</Text>
      <View style={styles.segment}>
        <Text style={styles.segmentOn}>全部成员</Text>
        <Text style={styles.segmentText}>守望亲属</Text>
        <Text style={styles.segmentText}>照护联系人</Text>
      </View>
      <View style={styles.treeCard}>
        <View style={styles.treeTop}>
          <TreeNode source={img.treeGrandma} name="张奶奶" role="奶奶" />
          <TreeNode source={img.treeGrandpa} name="陈建国" role="爷爷" />
        </View>
        <View style={styles.greenCouple} />
        <View style={styles.greenStem} />
        <View style={styles.greenBranch1} />
        <View style={styles.treeMid}>
          <TreeNode source={img.treeWang} name="王阿姨" role="女儿" />
          <TreeNode source={img.treeXiaomei} name="小美" role="女儿" />
        </View>
        <View style={styles.greenStem2} />
        <View style={styles.greenBranch2} />
        <View style={styles.treeBottom}>
          <TreeNode small source={img.treeKid} name="小旭" role="孙女" />
          <TreeNode small source={img.treeKid} name="乐乐" role="孙女" />
          <View style={styles.invite}>
            <UserPlus size={28} color={c.primaryDark} />
            <Text style={styles.inviteText}>+ 邀请成员</Text>
          </View>
        </View>
      </View>
      <View style={styles.whitePanel}>
        <View style={styles.panelHead}>
          <View style={styles.row}>
            <Users size={19} color={c.primaryDark} />
            <Text style={styles.h2}>成员信息</Text>
          </View>
          <Text style={styles.link}>查看全部 ›</Text>
        </View>
        {['陈建国   爷爷   北京', '张奶奶   奶奶   广州', '小美   女儿   深圳'].map((item) => (
          <View key={item} style={styles.infoLine}>
            <Text style={styles.infoText}>{item}</Text>
            <ChevronRight size={18} color={c.sub} />
          </View>
        ))}
      </View>
    </View>
  );
}

function TreeNode({ source, name, role, small }: { source: ImageSourcePropType; name: string; role: string; small?: boolean }) {
  return (
    <View style={styles.treeNode}>
      <Image source={source} style={small ? styles.treeAvatarSmall : styles.treeAvatar} />
      <Text style={styles.treeName}>{name}</Text>
      <Text style={styles.treeRole}>{role}</Text>
    </View>
  );
}

function ExplorePage() {
  return (
    <View style={styles.stack}>
      <View style={styles.chips}>
        {['已报名', '推荐活动', '线上课程', '长辈故事'].map((chip, i) => (
          <Text key={chip} style={i === 0 ? styles.chipOn : styles.chip}>{chip}</Text>
        ))}
      </View>
      <Text style={styles.pageSub}>看看长辈最近报名了什么，也一起发现新的兴趣 ❤</Text>
      <Text style={styles.h2}>长辈当前报名</Text>
      <ExploreEvent source={img.exploreTaiji} title="阳光小区太极晨练" who="爷爷已报名" time="明日 07:00" tag="即将开始" />
      <ExploreEvent source={img.exploreCalligraphy} title="社区春季书法交流会" who="奶奶已报名" time="周六 14:00" tag="本周活动" />
      <Text style={styles.h2}>一起探索</Text>
      <View style={styles.exploreGrid}>
        <ExploreMini source={img.explorePhone} title="智能手机防诈骗课" sub="线上课程 · 适合陪同学习" action="去看看" />
        <ExploreMini source={img.exploreGarden} title="花园摄影散步" sub="周末轻活动 · 可一起参加" action="代报名" />
      </View>
    </View>
  );
}

function ExploreEvent({ source, title, who, time, tag }: { source: ImageSourcePropType; title: string; who: string; time: string; tag: string }) {
  return (
    <View style={styles.exploreEvent}>
      <Image source={source} style={styles.exploreEventImg} />
      <View style={styles.flex}>
        <Text style={styles.eventTitle}>{title}</Text>
        <View style={styles.microRow}>
          <User size={13} color={c.sub} />
          <Text style={styles.muted}>{who}</Text>
        </View>
        <View style={styles.microRow}>
          <Calendar size={13} color={c.sub} />
          <Text style={styles.muted}>{time}</Text>
        </View>
        <Text style={styles.eventTag}>{tag}</Text>
      </View>
      <Pressable style={styles.detailButton}>
        <Text style={styles.detailButtonText}>查看详情</Text>
      </Pressable>
    </View>
  );
}

function ExploreMini({ source, title, sub, action }: { source: ImageSourcePropType; title: string; sub: string; action: string }) {
  return (
    <View style={styles.exploreMini}>
      <Image source={source} style={styles.exploreMiniImg} />
      <Text style={styles.eventTitle}>{title}</Text>
      <Text style={styles.muted}>{sub}</Text>
      <Text style={styles.miniAction}>{action}</Text>
    </View>
  );
}

function LetterPage() {
  return (
    <View style={styles.stack}>
      <LinearGradient colors={['#FFF8EE', '#F4D7B6']} style={styles.letterHero}>
        <View style={styles.floatBubbleA}>
          <Image source={img.familyPhoto} style={styles.floatPhoto} />
        </View>
        <View style={styles.floatBubbleB}>
          <Mic size={18} color={c.primaryDark} />
          <Text style={styles.floatText}>15"</Text>
        </View>
        <View style={styles.floatBubbleC}>
          <Sparkles size={18} color={c.primaryDark} />
          <Text style={styles.floatText}>大字版</Text>
        </View>
        <View style={styles.letterIconFloat}>
          <Mail size={44} color={c.primaryDark} />
        </View>
        <Text style={styles.letterTitle}>给长辈寄一封家书</Text>
        <Text style={styles.pageSub}>照片、视频、语音先漂进草稿，自动排成适合长辈阅读的大字版。</Text>
        <Pressable style={styles.sendButton}>
          <Send size={17} color="#fff" />
          <Text style={styles.sendButtonText}>发送给爷爷</Text>
        </Pressable>
      </LinearGradient>
      <View style={styles.letterIdeaRow}>
        <IdeaChip icon="照片" text="小旭海边捡贝壳" />
        <IdeaChip icon="语音" text="15 秒问候" />
      </View>
      <View style={styles.whitePanel}>
        <Text style={styles.h2}>今日草稿</Text>
        <Text style={styles.paragraph}>小旭在海边给您捡了贝壳。附语音 15 秒，语音条会优先显示在家书内容上方。</Text>
      </View>
    </View>
  );
}

function IdeaChip({ icon, text }: { icon: string; text: string }) {
  return (
    <View style={styles.ideaChip}>
      <Text style={styles.ideaIcon}>{icon}</Text>
      <Text style={styles.ideaText}>{text}</Text>
    </View>
  );
}

function ProfilePage() {
  return (
    <View style={styles.stack}>
      <LinearGradient colors={['#F4DDC2', '#FFF8EE']} style={styles.profileHero}>
        <Image source={img.familyXiaomei} style={styles.profileAvatar} />
        <View>
          <Text style={styles.profileName}>小美</Text>
          <Text style={styles.muted}>已关联 4 位家人 · 2 位照护联系人</Text>
        </View>
      </LinearGradient>
      <View style={styles.whitePanel}>
        <View style={styles.panelHead}>
          <View style={styles.row}>
            <ShieldCheck size={19} color={c.green} />
            <Text style={styles.h2}>护工关联情况</Text>
          </View>
          <Text style={styles.greenBadge}>正常同步</Text>
        </View>
        <Text style={styles.paragraph}>李阿姨已绑定爷爷、外婆的照护日志上传权限；紧急情况同步给家庭空间内的守望亲属。</Text>
      </View>
      {[
        ['亲情管理与授权', '健康守护数据、家庭树权限'],
        ['关联护工/照护联系人', '李阿姨 · 已关联；王护工 · 待确认'],
        ['关怀提醒设置', '用药提醒、喝水提醒、勿扰时段'],
        ['我的设备', '客厅相框已连接'],
        ['系统设置', '通知/字体/账号'],
      ].map(([name, sub]) => (
        <View key={name} style={styles.menuRow}>
          <Settings size={18} color={c.primaryDark} />
          <View style={styles.flex}>
            <Text style={styles.menuTitle}>{name}</Text>
            <Text style={styles.muted}>{sub}</Text>
          </View>
          <ChevronRight size={18} color={c.sub} />
        </View>
      ))}
    </View>
  );
}

function ElderWorksPage() {
  return (
    <View style={styles.stack}>
      <Text style={styles.pageSub}>长辈自己做的作品，会以大照片和语音说明的形式分享给子女。</Text>
      <MemoryWorkCard
        source={img.memoryConsult}
        author="爷爷"
        title="给小旭做的小木马"
        desc="爷爷说这块木料放了好多年，终于给小旭做成了能摆在书桌上的小作品。"
        tag={'附语音 28"'}
      />
      <MemoryWorkCard
        source={img.memorySewing}
        author="奶奶"
        title="老缝纫机旁的新围裙"
        desc="奶奶重新翻出年轻时用的缝纫机，给家里孩子缝了一条小围裙。"
        tag="想寄给女儿"
      />
      <MemoryWorkCard
        source={img.memoryOpera}
        author="外婆"
        title="戏曲扮相照片"
        desc="外婆挑了最喜欢的一张剧照，说想让孩子们知道她年轻时最开心的兴趣。"
        tag="已分享"
      />
    </View>
  );
}

function DraftsPage() {
  return (
    <View style={styles.stack}>
      <Text style={styles.pageSub}>这些故事还在共创中，家人可以补照片、补时间、补一句记忆。</Text>
      {[
        ['第一次搬进新家', '需要小美补充老房子的照片，以及妈妈记得的搬家日期。', img.memoryBaby, '待补照片'],
        ['爷爷进厂的第一天', '爷爷已经讲了开头，想让孩子们补一段“那时家里怎么支持他”。', img.memorySewing, '待补家人回忆'],
        ['每年春节的全家饭', '奶奶想一起整理几道家常菜背后的故事，等大家周末一起补。', img.familyPhoto, '本周共创'],
      ].map(([title, desc, source, tag]) => (
        <DraftCard key={title as string} title={title as string} desc={desc as string} source={source as ImageSourcePropType} tag={tag as string} />
      ))}
    </View>
  );
}

function MemoryWorkCard({ source, author, title, desc, tag }: { source: ImageSourcePropType; author: string; title: string; desc: string; tag: string }) {
  return (
    <View style={styles.workCard}>
      <Image source={source} style={styles.workPhoto} />
      <View style={styles.workBody}>
        <View style={styles.panelHead}>
          <Text style={styles.workAuthor}>{author}的作品</Text>
          <Text style={styles.orangeTiny}>{tag}</Text>
        </View>
        <Text style={styles.workTitle}>{title}</Text>
        <Text style={styles.paragraph}>{desc}</Text>
      </View>
    </View>
  );
}

function DraftCard({ source, title, desc, tag }: { source: ImageSourcePropType; title: string; desc: string; tag: string }) {
  return (
    <View style={styles.draftCard}>
      <Image source={source} style={styles.draftPhoto} />
      <View style={styles.flex}>
        <View style={styles.panelHead}>
          <Text style={styles.workTitle}>{title}</Text>
          <Text style={styles.orangeTiny}>{tag}</Text>
        </View>
        <Text style={styles.paragraph}>{desc}</Text>
        <Pressable style={styles.draftButton}>
          <Edit3 size={15} color="#fff" />
          <Text style={styles.draftButtonText}>一起补充</Text>
        </Pressable>
      </View>
    </View>
  );
}

function LandscapeMemory({ tab, go, openWorks, openDrafts }: { tab: Tab; go: (tab: Tab) => void; openWorks: () => void; openDrafts: () => void }) {
  return (
    <SafeAreaView style={styles.landscapeShell}>
      <StatusBar style="light" />
      <LinearGradient colors={['#070B1B', '#172C55', '#251245', '#070B1B']} style={styles.landscape}>
        <View style={styles.galaxyGlowA} />
        <View style={styles.galaxyGlowB} />
        <View style={[styles.star, styles.star1]} />
        <View style={[styles.star, styles.star2]} />
        <View style={[styles.star, styles.star3]} />
        <View style={[styles.star, styles.star4]} />
        <View style={styles.landscapeStatus}>
          <Text style={styles.landscapeTime}>09:41</Text>
          <Text style={styles.landscapeTime}>▮▮  Wi‑Fi  100%</Text>
        </View>
        <View style={styles.landscapeHead}>
          <Text style={styles.memoryTitleBig}>拾光记</Text>
          <View style={styles.memoryTabs}>
            <Text style={styles.memoryTabOn}>时光长河</Text>
            <Pressable onPress={openWorks}>
              <Text style={styles.memoryTab}>长辈作品</Text>
            </Pressable>
            <Pressable onPress={openDrafts}>
              <Text style={styles.memoryTab}>共创草稿箱</Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.memoryCards}>
          <MemorySide source={img.memorySewing} years="1973 - 1976" title="初入工作" />
          <MemorySide source={img.memoryOpera} years="1977 - 1981" title="恋爱成家" />
          <View style={styles.memoryMain}>
            <Image source={img.memoryBaby} style={styles.memoryMainImg} />
            <Text style={styles.memoryYears}>1982 - 1990</Text>
            <Text style={styles.memoryMainTitle}>为人父母</Text>
            <View style={styles.memoryButtons}>
              <Text style={styles.memoryOutline}>▶ 听原声</Text>
              <Text style={styles.memoryFill}>补充细节</Text>
            </View>
          </View>
          <MemorySide source={img.memorySewing2} years="1991 - 2005" title="奋斗年代" />
          <MemorySide source={img.memoryConsult} years="2006 - 至今" title="岁月静好" />
        </View>
        <View style={styles.timelineLine}>
          {[0, 1, 2, 3, 4].map((i) => <View key={i} style={[styles.timelineDot, i === 2 ? styles.timelineDotOn : null]} />)}
        </View>
        <BottomNav tab={tab} go={go} landscape />
      </LinearGradient>
    </SafeAreaView>
  );
}

function MemorySide({ source, years, title }: { source: ImageSourcePropType; years: string; title: string }) {
  return (
    <View style={styles.memorySide}>
      <Image source={source} style={styles.memorySideImg} />
      <Text style={styles.memoryYearsDim}>{years}</Text>
      <Text style={styles.memorySideTitle}>{title}</Text>
    </View>
  );
}

function Reaction({ Icon, label }: { Icon: LucideIcon; label: string }) {
  return (
    <Pressable style={styles.reaction}>
      <Icon size={16} color={c.text} />
      <Text style={styles.reactionText}>{label}</Text>
    </Pressable>
  );
}

function BottomNav({ tab, go, landscape = false }: { tab: Tab; go: (tab: Tab) => void; landscape?: boolean }) {
  const items: Array<[Tab, LucideIcon, string]> = [
    ['home', Home, '首页'],
    ['family', Users, '家庭空间'],
    ['letter', Mail, '家书'],
    ['memory', BookOpen, '拾光记'],
    ['profile', User, '我的'],
  ];

  return (
    <View style={[styles.nav, landscape ? styles.navLandscape : null]}>
      {items.map(([key, Icon, label]) => {
        const active = tab === key;
        const center = key === 'letter';
        return (
          <Pressable key={key} style={[styles.navItem, center ? styles.navCenterItem : null]} onPress={() => go(key)}>
            <View style={[center ? styles.navCenter : null, active && !center ? styles.navActiveCircle : null]}>
              <Icon size={center ? 30 : 23} color={center ? '#fff' : active ? c.primaryDark : '#8E8881'} />
            </View>
            <Text style={[styles.navText, active ? styles.navTextOn : null]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const softShadow = {
  shadowColor: '#8C6F52',
  shadowOpacity: 0.08,
  shadowRadius: 18,
  shadowOffset: { width: 0, height: 10 },
  elevation: 3,
};

const styles = StyleSheet.create({
  shell: { flex: 1, backgroundColor: '#EFF0F2', alignItems: 'center', justifyContent: 'center' },
  phone: { width: '100%', maxWidth: 402, flex: 1, maxHeight: 842, borderRadius: 38, overflow: 'hidden', backgroundColor: c.bg },
  status: { height: 48, paddingHorizontal: 28, paddingTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusText: { fontSize: 13, fontWeight: '800', color: '#5D5750' },
  statusDots: { flexDirection: 'row', gap: 8 },
  signal: { width: 16, height: 12, borderRadius: 3, backgroundColor: '#5E5C59' },
  header: { paddingHorizontal: 30, paddingBottom: 12, flexDirection: 'row', alignItems: 'center' },
  headerTitleRow: { flex: 1, minWidth: 0 },
  title: { flexShrink: 1, fontSize: 30, lineHeight: 38, fontWeight: '900', color: c.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  flex: { flex: 1 },
  roundIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: c.line },
  content: { flex: 1 },
  contentPad: { paddingHorizontal: 28, paddingBottom: 124, gap: 22 },
  stack: { gap: 22 },
  h2: { fontSize: 20, fontWeight: '900', color: c.text },
  h3: { fontSize: 16, fontWeight: '900', color: c.text },
  pageSub: { color: c.sub, fontSize: 15, lineHeight: 23 },
  paragraph: { color: c.sub, fontSize: 14, lineHeight: 22 },
  muted: { color: c.sub, fontSize: 12, lineHeight: 18 },
  link: { color: c.sub, fontSize: 13, fontWeight: '700' },
  microRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  storyList: { gap: 22, paddingTop: 14 },
  storyItem: { width: 72, alignItems: 'center' },
  igRing: { width: 68, height: 68, borderRadius: 34, borderWidth: 2, borderColor: c.primary, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  storyPic: { width: 58, height: 58, borderRadius: 29 },
  storyFresh: { position: 'absolute', top: 2, right: 0, overflow: 'hidden', borderRadius: 11, backgroundColor: '#F47C36', color: '#fff', paddingHorizontal: 5, paddingVertical: 2, fontSize: 11, fontWeight: '900' },
  storyLabel: { marginTop: 8, color: c.text, fontSize: 15, fontWeight: '900' },
  storyState: { color: c.sub, fontSize: 11 },
  whitePanel: { padding: 18, borderRadius: 25, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, ...softShadow },
  panelHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  goal: { marginTop: 4, color: c.primaryDark, fontSize: 12, fontWeight: '800' },
  elderCards: { paddingTop: 14, gap: 12 },
  elderCard: { width: 318, borderRadius: 18, backgroundColor: '#F9F5EF', padding: 14 },
  elderTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  elderAvatarFrame: { width: 62, height: 62, borderRadius: 18, padding: 5, backgroundColor: '#FFFDF9', borderWidth: 2, borderColor: '#E5CDAF', shadowColor: '#8C6F52', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 5 }, elevation: 2 },
  elderAvatar: { width: '100%', height: '100%', borderRadius: 13 },
  careAvatarFrame: { width: 58, height: 58, borderRadius: 18, padding: 5, backgroundColor: '#FFFDF9', borderWidth: 2, borderColor: '#E5CDAF' },
  careAvatar: { width: '100%', height: '100%', borderRadius: 13 },
  elderName: { fontSize: 16, fontWeight: '900', color: c.text },
  viewAll: { flexDirection: 'row', alignItems: 'center', borderRadius: 999, backgroundColor: '#fff', paddingHorizontal: 9, paddingVertical: 7 },
  viewAllText: { color: c.primaryDark, fontSize: 11, fontWeight: '900' },
  blockLabel: { marginTop: 14, marginBottom: 8, color: c.text, fontSize: 14, fontWeight: '900' },
  careLine: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  careText: { flex: 1, color: c.text, fontSize: 13, lineHeight: 19 },
  aiInsight: { marginTop: 14, padding: 12, borderRadius: 14, backgroundColor: '#FFF7EA', flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  aiText: { flex: 1, color: c.text, fontSize: 12, lineHeight: 18 },
  homeGrid: { flexDirection: 'row', gap: 14 },
  frameAssistCard: { borderRadius: 25, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, overflow: 'hidden', ...softShadow },
  overviewFrame: { marginTop: 16, borderRadius: 20, backgroundColor: '#F6EFE5', padding: 12 },
  frameStandaloneCard: { padding: 12, borderRadius: 25, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, ...softShadow },
  woodFrame: { borderRadius: 22, padding: 8, borderWidth: 1, borderColor: '#6C3F21', shadowColor: '#573117', shadowOpacity: 0.22, shadowRadius: 13, shadowOffset: { width: 0, height: 8 }, elevation: 4 },
  woodInner: { borderRadius: 16, padding: 4, backgroundColor: '#2D2118', borderWidth: 2, borderColor: '#E3BB84' },
  liveScreen: { height: 190, borderRadius: 12, overflow: 'hidden', backgroundColor: '#EEE8DD' },
  liveMain: { flex: 1, position: 'relative', backgroundColor: '#ddd' },
  livePhoto: { width: '100%', height: '100%' },
  liveWeather: { position: 'absolute', top: 10, left: 10, height: 34, width: 170, borderRadius: 17, backgroundColor: 'rgba(255,255,255,0.82)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 11, gap: 8 },
  liveTime: { color: c.text, fontSize: 17, fontWeight: '900' },
  liveCity: { color: c.text, fontSize: 10, fontWeight: '800' },
  liveMail: { position: 'absolute', top: 10, right: 10, width: 44, height: 34, borderRadius: 12, backgroundColor: 'rgba(225,158,91,0.84)', alignItems: 'center', justifyContent: 'center' },
  liveMailBadge: { position: 'absolute', top: -8, right: -8, width: 20, height: 20, borderRadius: 10, backgroundColor: '#E75151', color: '#fff', textAlign: 'center', lineHeight: 20, fontSize: 11, fontWeight: '900' },
  liveCaption: { position: 'absolute', left: 10, right: 10, bottom: 10, minHeight: 58, borderRadius: 14, backgroundColor: 'rgba(40,34,29,0.36)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.38)', padding: 9, flexDirection: 'row', gap: 8, alignItems: 'center' },
  liveAvatar: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: '#fff' },
  liveKin: { color: '#fff', fontSize: 13, fontWeight: '900', textShadowColor: 'rgba(0,0,0,0.45)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
  liveCaptionText: { color: '#fff', fontSize: 10, lineHeight: 14, fontWeight: '800', textShadowColor: 'rgba(0,0,0,0.55)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
  frameAssistImage: { width: '100%', height: 178, borderRadius: 13 },
  frameAssistFooter: { paddingTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  assistIconSmall: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#F7EBDD', alignItems: 'center', justifyContent: 'center' },
  frameAssistTitle: { color: c.text, fontSize: 17, fontWeight: '900' },
  assistButtonCompact: { height: 46, borderRadius: 14, paddingHorizontal: 18, backgroundColor: c.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  mediaCard: { flex: 1, padding: 14, borderRadius: 22, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, ...softShadow },
  orangeBadge: { overflow: 'hidden', borderRadius: 8, backgroundColor: '#FFF0DF', color: c.primaryDark, paddingHorizontal: 7, paddingVertical: 3, fontSize: 10, fontWeight: '900' },
  videoWrap: { marginTop: 12, height: 104, borderRadius: 10, overflow: 'hidden' },
  videoImg: { width: '100%', height: '100%' },
  playCircle: { position: 'absolute', left: '50%', top: '50%', marginLeft: -20, marginTop: -20, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center' },
  videoTitle: { marginTop: 10, color: c.text, fontSize: 13, fontWeight: '800' },
  assistCard: { flex: 1, padding: 18, borderRadius: 22, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, ...softShadow },
  assistIcon: { alignSelf: 'flex-end', width: 48, height: 48, borderRadius: 24, backgroundColor: '#F7EBDD', alignItems: 'center', justifyContent: 'center' },
  assistButton: { marginTop: 20, height: 48, borderRadius: 12, backgroundColor: c.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  assistButtonText: { color: '#fff', fontSize: 15, fontWeight: '900' },
  logBanner: { minHeight: 86, padding: 16, borderRadius: 22, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, flexDirection: 'row', alignItems: 'center', gap: 13, ...softShadow },
  logIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#F6EBDC', alignItems: 'center', justifyContent: 'center' },
  orangeTiny: { overflow: 'hidden', borderRadius: 6, borderWidth: 1, borderColor: '#F0D8BD', color: c.primaryDark, paddingHorizontal: 5, paddingVertical: 2, fontSize: 9, fontWeight: '900' },
  exploreBanner: { padding: 15, borderRadius: 20, backgroundColor: '#FFFDF9', borderWidth: 1, borderColor: c.line, flexDirection: 'row', alignItems: 'center', gap: 12, ...softShadow },
  overviewQuickRow: { marginTop: 12, padding: 13, borderRadius: 17, backgroundColor: '#FFFDF9', borderWidth: 1, borderColor: c.line, flexDirection: 'row', alignItems: 'center', gap: 11 },
  overviewQuickIcon: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#F6EBDC', alignItems: 'center', justifyContent: 'center' },
  editRow: { padding: 15, borderRadius: 18, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, flexDirection: 'row', alignItems: 'center', gap: 12 },
  editIndex: { width: 28, height: 28, borderRadius: 14, backgroundColor: c.chip, color: c.primaryDark, fontWeight: '900', textAlign: 'center', lineHeight: 28 },
  editTitle: { color: c.text, fontSize: 14, fontWeight: '900' },
  noteBox: { padding: 16, borderRadius: 18, backgroundColor: '#F4FFF6', borderWidth: 1, borderColor: '#D8F0DE', flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  storyShell: { flex: 1, backgroundColor: '#17130F', alignItems: 'center', justifyContent: 'center' },
  storyFull: { width: '100%', maxWidth: 402, flex: 1, maxHeight: 842, borderRadius: 38, overflow: 'hidden' },
  storyPager: { flex: 1 },
  storyPage: { flex: 1, padding: 22, paddingTop: 52 },
  storyProgressRow: { flexDirection: 'row', gap: 6 },
  storyProgress: { flex: 1, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.25)', overflow: 'hidden' },
  storyProgressOn: { width: '100%', height: 4, borderRadius: 2, backgroundColor: '#fff', opacity: 0 },
  storyProgressVisible: { opacity: 1 },
  storyTop: { marginTop: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  storyWhite: { color: '#fff', fontSize: 14, fontWeight: '800' },
  storyTapArea: { marginTop: 24, position: 'relative' },
  storyLeftTap: { position: 'absolute', left: 0, top: 0, bottom: 0, width: '38%' },
  storyPhoto: { width: '100%', height: 430, borderRadius: 28 },
  storyCopy: { marginTop: -50, marginHorizontal: 12, padding: 18, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.95)', gap: 12 },
  storyTitle: { color: c.text, fontSize: 20, fontWeight: '900' },
  storyDesc: { color: c.sub, fontSize: 14, lineHeight: 21 },
  memberStrip: { gap: 12 },
  memberCard: { width: 132, padding: 14, borderRadius: 22, backgroundColor: '#fff', alignItems: 'center', borderWidth: 1, borderColor: c.line },
  memberActive: { borderColor: c.primary, backgroundColor: '#FFF5EA' },
  memberAvatar: { width: 64, height: 64, borderRadius: 32 },
  memberName: { marginTop: 10, color: c.text, fontSize: 18, fontWeight: '900' },
  memberMeta: { marginTop: 5, color: c.sub, fontSize: 12 },
  moreMembers: { width: 88, borderRadius: 22, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, alignItems: 'center', justifyContent: 'center', padding: 10 },
  moreText: { marginTop: 8, color: c.text, fontSize: 16, lineHeight: 24, fontWeight: '900', textAlign: 'center' },
  post: { padding: 16, borderRadius: 24, backgroundColor: c.card, borderWidth: 1, borderColor: c.line, ...softShadow },
  smallAvatar: { width: 36, height: 36, borderRadius: 18 },
  postAuthor: { color: c.text, fontSize: 16, fontWeight: '900' },
  greenBadge: { overflow: 'hidden', borderRadius: 999, backgroundColor: '#E8F6E9', color: '#2A9B4E', paddingHorizontal: 9, paddingVertical: 4, fontSize: 10, fontWeight: '900' },
  voiceFirst: { marginTop: 14, padding: 9, borderRadius: 12, backgroundColor: '#FFF2E4', flexDirection: 'row', alignItems: 'center', gap: 8 },
  wave: { flex: 1, height: 4, borderRadius: 2, backgroundColor: '#E1B47D' },
  voiceText: { color: c.primaryDark, fontSize: 12, fontWeight: '900' },
  postTitle: { marginTop: 10, color: c.text, fontSize: 18, fontWeight: '900', lineHeight: 25 },
  postText: { marginTop: 6, color: c.text, fontSize: 15, lineHeight: 23 },
  postPhoto: { marginTop: 14, width: '100%', height: 320, borderRadius: 16 },
  postFoot: { marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  reaction: { minHeight: 36, borderRadius: 12, backgroundColor: '#FAF8F2', paddingHorizontal: 11, flexDirection: 'row', alignItems: 'center', gap: 5 },
  reactionText: { color: c.text, fontSize: 12, fontWeight: '800' },
  reply: { marginLeft: 'auto', minHeight: 36, justifyContent: 'center', paddingHorizontal: 13, borderRadius: 12, backgroundColor: '#F4FFF6' },
  replyText: { color: '#258C48', fontSize: 13, fontWeight: '900' },
  segment: { height: 54, borderRadius: 18, backgroundColor: '#F3EEE7', flexDirection: 'row', alignItems: 'center', padding: 5 },
  segmentOn: { flex: 1, textAlign: 'center', color: c.primaryDark, fontWeight: '900', backgroundColor: '#FFEFE1', borderRadius: 14, paddingVertical: 12 },
  segmentText: { flex: 1, textAlign: 'center', color: c.sub, fontWeight: '800' },
  treeCard: { height: 560, borderRadius: 26, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, position: 'relative', paddingTop: 28, overflow: 'hidden', ...softShadow },
  treeTop: { flexDirection: 'row', justifyContent: 'center', gap: 56 },
  treeMid: { marginTop: 88, flexDirection: 'row', justifyContent: 'center', gap: 56 },
  treeBottom: { marginTop: 72, flexDirection: 'row', justifyContent: 'center', gap: 22 },
  treeNode: { width: 82, alignItems: 'center' },
  treeAvatar: { width: 72, height: 72, borderRadius: 36, borderWidth: 3, borderColor: '#DDEFE0' },
  treeAvatarSmall: { width: 58, height: 58, borderRadius: 29, borderWidth: 3, borderColor: '#DDEFE0' },
  treeName: { marginTop: 8, color: c.text, fontSize: 16, fontWeight: '900' },
  treeRole: { marginTop: 4, overflow: 'hidden', borderRadius: 8, backgroundColor: '#FFF1E4', color: c.primaryDark, paddingHorizontal: 9, paddingVertical: 4, fontSize: 12, fontWeight: '900' },
  greenCouple: { position: 'absolute', top: 64, left: 141, width: 86, height: 3, backgroundColor: c.green },
  greenStem: { position: 'absolute', top: 66, left: 183, width: 3, height: 123, backgroundColor: c.green },
  greenBranch1: { position: 'absolute', top: 188, left: 113, width: 146, height: 43, borderTopWidth: 3, borderLeftWidth: 3, borderRightWidth: 3, borderColor: c.green, borderTopLeftRadius: 10, borderTopRightRadius: 10 },
  greenStem2: { position: 'absolute', top: 323, left: 183, width: 3, height: 58, backgroundColor: c.green },
  greenBranch2: { position: 'absolute', top: 380, left: 76, width: 216, height: 42, borderTopWidth: 3, borderLeftWidth: 3, borderRightWidth: 3, borderColor: c.green, borderTopLeftRadius: 10, borderTopRightRadius: 10 },
  invite: { width: 78, height: 92, borderRadius: 18, borderWidth: 1, borderStyle: 'dashed', borderColor: c.primary, alignItems: 'center', justifyContent: 'center', gap: 6 },
  inviteText: { color: c.primaryDark, fontSize: 12, fontWeight: '900', textAlign: 'center' },
  infoLine: { paddingVertical: 14, borderTopWidth: 1, borderTopColor: c.line, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoText: { color: c.text, fontSize: 15, fontWeight: '800' },
  chips: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  chipOn: { overflow: 'hidden', borderRadius: 999, backgroundColor: c.dark, color: '#fff', paddingHorizontal: 18, paddingVertical: 9, fontSize: 14, fontWeight: '900' },
  chip: { overflow: 'hidden', borderRadius: 999, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, color: c.sub, paddingHorizontal: 18, paddingVertical: 9, fontSize: 14, fontWeight: '900' },
  exploreEvent: { padding: 12, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, flexDirection: 'row', alignItems: 'center', gap: 13, ...softShadow },
  exploreEventImg: { width: 128, height: 86, borderRadius: 13 },
  eventTitle: { color: c.text, fontSize: 16, fontWeight: '900' },
  eventTag: { alignSelf: 'flex-start', overflow: 'hidden', marginTop: 7, borderRadius: 7, backgroundColor: '#FFF1E4', color: c.primaryDark, paddingHorizontal: 7, paddingVertical: 4, fontSize: 11, fontWeight: '900' },
  detailButton: { paddingHorizontal: 12, paddingVertical: 10, borderRadius: 999, backgroundColor: c.primary },
  detailButtonText: { color: '#fff', fontSize: 12, fontWeight: '900' },
  exploreGrid: { flexDirection: 'row', gap: 13 },
  exploreMini: { flex: 1, padding: 12, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, ...softShadow },
  exploreMiniImg: { width: '100%', height: 104, borderRadius: 12, marginBottom: 10 },
  miniAction: { marginTop: 10, alignSelf: 'flex-end', color: c.primaryDark, fontWeight: '900', borderWidth: 1, borderColor: c.primary, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 },
  letterHero: { minHeight: 282, padding: 26, borderRadius: 28, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: c.line, position: 'relative', overflow: 'hidden' },
  letterIconFloat: { width: 82, height: 82, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.54)', borderWidth: 1, borderColor: '#F3D6B8', alignItems: 'center', justifyContent: 'center' },
  letterTitle: { marginTop: 14, color: c.text, fontSize: 23, fontWeight: '900' },
  floatBubbleA: { position: 'absolute', left: 22, top: 28, width: 72, height: 72, borderRadius: 24, padding: 5, backgroundColor: 'rgba(255,255,255,0.62)', transform: [{ rotate: '-8deg' }] },
  floatPhoto: { width: '100%', height: '100%', borderRadius: 19 },
  floatBubbleB: { position: 'absolute', right: 26, top: 38, minWidth: 62, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.72)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, transform: [{ rotate: '7deg' }] },
  floatBubbleC: { position: 'absolute', left: 48, bottom: 30, minWidth: 86, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.72)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, transform: [{ rotate: '5deg' }] },
  floatText: { color: c.primaryDark, fontSize: 12, fontWeight: '900' },
  letterIdeaRow: { flexDirection: 'row', gap: 12 },
  ideaChip: { flex: 1, minHeight: 76, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, padding: 13, justifyContent: 'center', ...softShadow },
  ideaIcon: { alignSelf: 'flex-start', overflow: 'hidden', borderRadius: 999, backgroundColor: '#FFF1E4', color: c.primaryDark, paddingHorizontal: 8, paddingVertical: 4, fontSize: 11, fontWeight: '900' },
  ideaText: { marginTop: 8, color: c.text, fontSize: 14, fontWeight: '900', lineHeight: 19 },
  sendButton: { marginTop: 18, height: 46, borderRadius: 999, paddingHorizontal: 22, backgroundColor: c.primary, flexDirection: 'row', alignItems: 'center', gap: 8 },
  sendButtonText: { color: '#fff', fontSize: 15, fontWeight: '900' },
  profileHero: { padding: 20, borderRadius: 25, flexDirection: 'row', alignItems: 'center', gap: 16 },
  profileAvatar: { width: 68, height: 68, borderRadius: 34 },
  profileName: { color: c.text, fontSize: 22, fontWeight: '900' },
  menuRow: { padding: 16, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuTitle: { color: c.text, fontSize: 15, fontWeight: '900' },
  workCard: { borderRadius: 26, overflow: 'hidden', backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, ...softShadow },
  workPhoto: { width: '100%', height: 238 },
  workBody: { padding: 17, gap: 9 },
  workAuthor: { color: c.primaryDark, fontSize: 13, fontWeight: '900' },
  workTitle: { color: c.text, fontSize: 18, fontWeight: '900', lineHeight: 25 },
  draftCard: { padding: 14, borderRadius: 24, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, flexDirection: 'row', gap: 13, ...softShadow },
  draftPhoto: { width: 104, height: 132, borderRadius: 16 },
  draftButton: { marginTop: 12, alignSelf: 'flex-start', height: 36, borderRadius: 999, paddingHorizontal: 15, backgroundColor: c.primary, flexDirection: 'row', alignItems: 'center', gap: 6 },
  draftButtonText: { color: '#fff', fontSize: 13, fontWeight: '900' },
  nav: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 92, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 14, backgroundColor: 'rgba(255,255,255,0.96)', borderTopWidth: 1, borderTopColor: c.line, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  navLandscape: { left: 74, right: 74, bottom: 8, height: 64, borderRadius: 32, paddingBottom: 8, borderWidth: 1, borderColor: c.line },
  navItem: { width: 68, alignItems: 'center', justifyContent: 'center' },
  navCenterItem: { marginTop: -30 },
  navCenter: { width: 78, height: 78, borderRadius: 39, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center', ...softShadow },
  navActiveCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#FFF1E4', alignItems: 'center', justifyContent: 'center' },
  navText: { marginTop: 4, color: '#8E8881', fontSize: 12, fontWeight: '900', textAlign: 'center' },
  navTextOn: { color: c.primaryDark },
  landscapeShell: { flex: 1, backgroundColor: '#0F172A', alignItems: 'center', justifyContent: 'center' },
  landscape: { width: '100%', maxWidth: 960, flex: 1, maxHeight: 540, borderRadius: 26, overflow: 'hidden', padding: 28, position: 'relative' },
  galaxyGlowA: { position: 'absolute', width: 420, height: 180, borderRadius: 120, backgroundColor: 'rgba(112,151,255,0.18)', left: 250, top: 80, transform: [{ rotate: '-18deg' }] },
  galaxyGlowB: { position: 'absolute', width: 340, height: 150, borderRadius: 100, backgroundColor: 'rgba(218,160,97,0.12)', right: 88, bottom: 106, transform: [{ rotate: '14deg' }] },
  star: { position: 'absolute', width: 3, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,236,197,0.85)' },
  star1: { top: 72, left: 180 },
  star2: { top: 126, right: 210, width: 2, height: 2 },
  star3: { top: 314, left: 84, width: 2, height: 2 },
  star4: { bottom: 126, right: 92 },
  landscapeStatus: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  landscapeTime: { color: '#fff', fontSize: 15, fontWeight: '800' },
  landscapeHead: { marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 26 },
  memoryTitleBig: { color: '#fff', fontSize: 30, fontWeight: '900' },
  memoryTabs: { flexDirection: 'row', gap: 12 },
  memoryTabOn: { overflow: 'hidden', borderRadius: 999, backgroundColor: c.primary, color: '#fff', paddingHorizontal: 18, paddingVertical: 9, fontSize: 14, fontWeight: '900' },
  memoryTab: { overflow: 'hidden', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.92)', color: c.sub, paddingHorizontal: 18, paddingVertical: 9, fontSize: 14, fontWeight: '900' },
  memoryCards: { marginTop: 42, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 18 },
  memorySide: { width: 166, height: 246, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', backgroundColor: 'rgba(255,255,255,0.08)', padding: 10 },
  memorySideImg: { width: '100%', height: 124, borderRadius: 15, opacity: 0.88 },
  memoryYearsDim: { marginTop: 12, color: '#D0B78E', fontSize: 12, fontWeight: '900' },
  memorySideTitle: { marginTop: 6, color: '#fff', fontSize: 20, fontWeight: '900' },
  memoryMain: { width: 280, height: 318, borderRadius: 28, backgroundColor: '#FFF8EF', padding: 14, alignItems: 'stretch' },
  memoryMainImg: { width: '100%', height: 196, borderRadius: 19 },
  memoryYears: { marginTop: 13, color: '#BFA57F', fontSize: 13, fontWeight: '900', letterSpacing: 1 },
  memoryMainTitle: { marginTop: 4, color: c.text, fontSize: 26, fontWeight: '900' },
  memoryButtons: { marginTop: 10, flexDirection: 'row', gap: 8 },
  memoryOutline: { flex: 1, textAlign: 'center', overflow: 'hidden', borderRadius: 10, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, paddingVertical: 8, color: c.text, fontWeight: '900' },
  memoryFill: { flex: 1, textAlign: 'center', overflow: 'hidden', borderRadius: 10, backgroundColor: c.primary, paddingVertical: 8, color: '#fff', fontWeight: '900' },
  timelineLine: { position: 'absolute', left: 110, right: 110, bottom: 104, height: 2, backgroundColor: 'rgba(255,255,255,0.18)', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  timelineDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#5B6476', borderWidth: 2, borderColor: '#A7ACB7' },
  timelineDotOn: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#F6D1A6', borderColor: '#FFEAD1' },
  aiMemory: { position: 'absolute', left: 220, right: 220, bottom: 78, height: 56, borderRadius: 18, backgroundColor: '#FFF8EF', flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18 },
  aiMemoryTitle: { color: c.text, fontSize: 16, fontWeight: '900' },
  aiMemorySub: { color: c.sub, fontSize: 11 },
  memoryActionPill: { overflow: 'hidden', borderRadius: 999, backgroundColor: '#fff', borderWidth: 1, borderColor: c.line, color: c.text, paddingHorizontal: 18, paddingVertical: 9, fontWeight: '900' },
});
