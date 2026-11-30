/* V17: information architecture + user flows + research plan per project.
   Built ONLY from the real screens in assets/projects/<id>/ (labels you can see in the screens).
   flow lanes: s = screen number (1-based, order of `screens` in project-content.js), l = label.
   `reviews` is empty on purpose: add REAL quotes only, e.g. reviews:[{q:'...',who:'...',src:'Interview / App Store'}]. Empty = section hidden. */
window.PROJECT_STRUCT={
tagmoi:{
 ia:{root:'TagMoi',note:'Bottom bar: Chats · Camera · Profile · Tools',branches:[
  {t:'Get started',c:['Splash','Login','Sign up']},
  {t:'Profile',c:['Public','Business','Personal','Edit profile','Tags','Highlights','My links']},
  {t:'Tools',c:['Buy TagMoi','Activate TagMoi','My tags','My links','Highlight','Medical ID','My QR','Insights','Tag log']},
  {t:'Chats',c:['Public chats','Business chats','Conversation']},
  {t:'Business',c:['Catalog','Coupon','Offer','Stories']},
  {t:'Settings',c:['Notifications','Appearance','Privacy control','Chats','Password','Language','Permissions','Invite friends']}]},
 flow:[
  {t:'Get started',steps:[{s:1,l:'Welcome'},{s:2,l:'Log in'},{s:3,l:'Or sign up'},{s:4,l:'Public profile'}]},
  {t:'Tag a device',steps:[{s:8,l:'Tools'},{s:10,l:'Add new tag'},{s:11,l:'Activate'},{s:12,l:'Tag log'}]},
  {t:'Share and connect',steps:[{s:5,l:'Pick business profile'},{s:21,l:'Share my QR'},{s:14,l:'Chats'},{s:15,l:'Conversation'}]}],
 q:['When do people want to share a personal link and when a business one?','What stops people from keeping several profiles up to date?','Which profile should open first when someone taps a tag?'],
 h:['One account with three profiles is easier than three accounts.','A visible privacy control per profile builds trust in sharing.','Tapping a tag should need no explanation after the first time.'],
 m:['Interviews with people who run a side business','Competitor scan of link-in-bio and NFC card apps','Usability test of the tag activation steps']},
tabibak:{
 ia:{root:'Tabibak',note:'Arabic-first · right to left',branches:[
  {t:'Get started',c:['Intro slides','Email login','Apple or Google sign in']},
  {t:'Find a doctor',c:['Home','Doctors list','Filters','Map search']},
  {t:'Doctor profile',c:['About','Location','Reviews','Book a visit']},
  {t:'Booking',c:['Details','Payment','Confirmation']},
  {t:'Talk',c:['Chat','Voice call','Video call','Messages list']},
  {t:'My account',c:['Personal info','Payment methods','Prescriptions','Notifications']}]},
 flow:[
  {t:'Onboarding',steps:[{s:4,l:'Talk to specialists'},{s:5,l:'Pick a doctor'},{s:6,l:'Get support'},{s:9,l:'Sign in'}]},
  {t:'Book a visit',steps:[{s:3,l:'Home'},{s:7,l:'Doctors list'},{s:10,l:'Doctor profile'},{s:13,l:'Payment'},{s:14,l:'Booked'}]},
  {t:'Consultation',steps:[{s:21,l:'Chat'},{s:16,l:'Voice call'},{s:1,l:'Video call'},{s:20,l:'Rate the doctor'}]}],
 q:['What makes someone trust a doctor they have never met?','Do people prefer chat, voice or video for a first consultation?','Which details decide the choice: price, rating or distance?'],
 h:['Ratings and a clear price on the list make the choice faster.','Chat first, then voice or video, lowers the barrier for a first visit.','Arabic-first layout matters more than translated screens.'],
 m:['Interviews with patients who booked a doctor online','Review mining of existing doctor-booking apps','Task test: find and book a doctor in under 2 minutes']},
nursy:{
 ia:{root:'Nursy',note:'Two roles: patient and nurse',branches:[
  {t:'Get started',c:['Splash','3 intro slides','Sign in','Sign up as patient or nurse','Phone verification']},
  {t:'Home',c:['Nursing service','Emergency call','Side menu']},
  {t:'Order',c:['On spot or scheduled','Hourly or specific services','Cost','Find a nurse','Track arrival']},
  {t:'Payment',c:['Checkout','Cash or card','Success','Receipt']},
  {t:'After the visit',c:['Review','Complaints','Order history','Order details']},
  {t:'Account',c:['Chat','Accounts','Help and contact','Log out']}]},
 flow:[
  {t:'Join',steps:[{s:1,l:'Splash'},{s:3,l:'Intro'},{s:6,l:'Choose a role'},{s:8,l:'Sign up'},{s:11,l:'Verify phone'}]},
  {t:'Order a nurse',steps:[{s:13,l:'Home'},{s:14,l:'Order details'},{s:17,l:'See the cost'},{s:16,l:'Find a nurse'},{s:19,l:'Nurse on the way'}]},
  {t:'Pay and review',steps:[{s:21,l:'Checkout'},{s:22,l:'Success'},{s:23,l:'Receipt'},{s:24,l:'Review'}]}],
 q:['What does a family need to know before letting a nurse into the home?','How urgent is the typical request: on the spot or scheduled?','What would make a nurse accept or decline an order?'],
 h:['Showing the nurse photo, rating and arrival time builds trust before the visit.','A cost shown before confirming removes the biggest worry.','Two clearly separated roles keep both flows short.'],
 m:['Interviews with patients and with nurses','Competitor scan of home-care and nurse-booking apps','Usability test of the order flow with a family caregiver']},
food:{
 ia:{root:"What's The Food",note:'Android and iOS',branches:[
  {t:'Get started',c:['Welcome','Log in','Sign up','Continue as guest','Password reset']},
  {t:'Discover',c:['Categories','Recommended','Search','Filters','Restaurants list']},
  {t:'Restaurant',c:['Deals','Ingredients','Reviews and ratings']},
  {t:'Order',c:['Basket','Schedule order','Delivery address','Payment method','Promo code']},
  {t:'After ordering',c:['Success','My orders','Rate the food']},
  {t:'Account',c:['My order','Offers','Payment method','Themes','Favourite','Language','Help']}]},
 flow:[
  {t:'Get started',steps:[{s:2,l:'Welcome'},{s:3,l:'Log in'},{s:4,l:'Or sign up'},{s:5,l:'Home'}]},
  {t:'Choose food',steps:[{s:6,l:'Search'},{s:7,l:'Filters'},{s:9,l:'Restaurant'},{s:11,l:'Pick an item'}]},
  {t:'Order for any day',steps:[{s:12,l:'Basket'},{s:13,l:'Schedule order'},{s:14,l:'Checkout'},{s:16,l:'Success'},{s:17,l:'My orders'}]}],
 q:['How often do people want to order for another day?','Which filters do people use first when choosing a restaurant?','Do ratings and comments change what people order?'],
 h:['Scheduled orders matter to people planning meals or events.','Ratings on every dish beat ratings on the restaurant alone.','Guest checkout removes a drop-off point before the first order.'],
 m:['Short survey on ordering habits','Competitor scan of delivery apps in the area','Usability test of schedule order and checkout']},
cabank:{
 ia:{root:'CaBank',note:'Home shows the 9 quick actions',branches:[
  {t:'Get started',c:['Sign in','Sign up','Touch ID']},
  {t:'Money',c:['Account and card','Transfer','Withdraw','Exchange rate','Interest rate']},
  {t:'Pay',c:['Pay the bill','Mobile prepaid','Credit card','Payment history']},
  {t:'Save',c:['Save online','Beneficiary']},
  {t:'Insights',c:['Transaction report','Messages']},
  {t:'Settings',c:['Password','Touch ID','Language','App information','Branches','Customer care']}]},
 flow:[
  {t:'Get started',steps:[{s:2,l:'Sign up'},{s:1,l:'Sign in'},{s:3,l:'Home'},{s:4,l:'Account and card'}]},
  {t:'Send money',steps:[{s:3,l:'Quick action'},{s:7,l:'Choose beneficiary'},{s:8,l:'Enter details'},{s:9,l:'Confirm'},{s:10,l:'Success'}]},
  {t:'Pay a bill',steps:[{s:13,l:'Enter bill code'},{s:14,l:'Pick bill type'},{s:15,l:'Payment history'},{s:21,l:'Transaction report'}]}],
 q:['Which tasks do people open a banking app for most often?','Where do people get stuck when sending money?','What do people need to see before they confirm a transfer?'],
 h:['Nine quick actions on the home screen cover most visits.','A confirm screen with all details reduces transfer errors.','Clear bill types shorten the payment flow.'],
 m:['Task ranking survey with bank app users','Competitor scan of mobile banking apps','Usability test of transfer and bill payment']},
moneysave:{
 ia:{root:'Money Save',note:'Secured by PIN and Face ID',branches:[
  {t:'Get started',c:['Welcome','Create account','PIN code','Face ID']},
  {t:'Home',c:['Account and IBAN','Add money','Translations','Money transfer','Address receipts']},
  {t:'Card',c:['My card','Subscription','Change limits','Contactless and online','Other offers']},
  {t:'Recipients',c:['My contacts','Add recipient']},
  {t:'Activity',c:['Receipt','Notifications','Search']},
  {t:'Profile',c:['Personal information','Change password','View IBAN','Statements','Achievements','Menu and legal']}]},
 flow:[
  {t:'Secure sign in',steps:[{s:1,l:'Welcome'},{s:2,l:'Create account'},{s:3,l:'Enter PIN'},{s:5,l:'Face ID'},{s:7,l:'Home'}]},
  {t:'Send money',steps:[{s:8,l:'New transfer'},{s:9,l:'My contacts'},{s:10,l:'Add recipient'},{s:14,l:'Receipt'}]},
  {t:'Manage the card',steps:[{s:11,l:'Card'},{s:12,l:'Subscription'},{s:13,l:'Other offers'},{s:15,l:'Notifications'}]}],
 q:['Which card controls do people need to reach in one tap?','How do people feel about PIN versus Face ID?','What makes a recipient list feel safe to use?'],
 h:['Face ID after the first PIN keeps sign in fast and secure.','Card limits and block should sit on the card screen, not in settings.','A saved recipient shortens repeated transfers.'],
 m:['Interviews with people who use several finance apps','Competitor scan of neobank apps','Usability test of card controls and transfer']},
adl:{
 ia:{root:'Al-Mizan',note:'Arabic website · right to left',branches:[
  {t:'Home',c:['Hero and call to action','Key numbers']},
  {t:'Services',c:['Services list','Service detail']},
  {t:'Lawyers',c:['Team list','Lawyer profile']},
  {t:'Book a consultation',c:['1 Type','2 Date and time','3 Your details','4 Payment','Confirmation']},
  {t:'My account',c:['My cases','Case tracking']},
  {t:'Contact',c:['Message form','Map and hours']}]},
 flow:[
  {t:'Find the right service',steps:[{s:1,l:'Home'},{s:2,l:'Services'},{s:3,l:'Service detail'},{s:4,l:'Choose a lawyer'}]},
  {t:'Book a consultation',steps:[{s:5,l:'Type'},{s:6,l:'Date and time'},{s:7,l:'Your details'},{s:8,l:'Payment'},{s:9,l:'Confirmed'}]},
  {t:'After booking',steps:[{s:11,l:'My account'},{s:12,l:'Case tracking'},{s:10,l:'Contact'}]}],
 q:['What makes a law office feel credible in the first 10 seconds?','Do people book online or prefer to call first?','What do clients want to see while their case is open?'],
 h:['Numbers and lawyer profiles build trust faster than long copy.','A four-step booking with a summary panel reduces drop-off.','Case tracking brings clients back to the site.'],
 m:['Interviews with past clients of law offices','Competitor scan of Arabic law firm websites','Usability test of the booking steps']},
finsweet:{
 ia:{root:'Finsweet Blog',note:'9 pages, one style guide',branches:[
  {t:'Home',c:['Featured post','Latest posts']},
  {t:'Blog',c:['All posts','Category page']},
  {t:'Reading',c:['Blog post','Author page']},
  {t:'About',c:['About us']},
  {t:'Contact',c:['Contact form']},
  {t:'Legal and system',c:['Privacy policy','Style guide']}]},
 flow:[
  {t:'Read a post',steps:[{s:1,l:'Home'},{s:3,l:'Blog'},{s:6,l:'Category'},{s:4,l:'Blog post'},{s:5,l:'Author'}]},
  {t:'Get in touch',steps:[{s:1,l:'Home'},{s:2,l:'About us'},{s:7,l:'Contact'}]}],
 q:['What makes readers finish an article?','How do readers move from one post to the next?','What do readers look for on an author page?'],
 h:['A clear type scale and wide margins keep readers on the page.','Category pages help readers find the next post.','One style guide keeps nine pages consistent.'],
 m:['Reading tests with 5 users on the post page','Competitor scan of blog templates','Heatmap review after launch']}
};
