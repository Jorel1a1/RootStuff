import json
artfile = "./src/content/details/art.json"
sportsfile = "./src/content/details/sports.json"
govtfile = "./src/content/details/govt.json"
makerfile = "./src/content/details/maker.json"
cultfile = "./src/content/details/culture.json"
commfile = "./src/content/details/community.json"
count = {} 
files = [artfile, sportsfile, govtfile, makerfile, cultfile, commfile]
insertList = []
result = []
for file in files:
    with open(file, "r") as f:
        for fr in json.loads(f.read()):
            insertList.append(fr)
        # for line in f.readlines():
        #     tempJson = {}
        #     tempJson = {line}
        #     print(tempJson)
for fr in insertList:
    if fr["cluster"] not in count:
        count[fr["cluster"]] = 0
    count[fr["cluster"]] += 1
    
    result.append(
            {
                "cluster":fr["cluster"],
                "club_name": fr["club_name"],
                "club_desc": fr["Club Description"],
                "club_schedule": fr["schedule"],
                "facebook": None, 
                "discord": None,
                "twitter": None,
                "telegram": fr["President's Telegram Handle"],
                "instagram": fr["ig"],
                "tiktok": None,
                "youtube": None,
                "website": None,
                "others": fr["Other"],
                "poc_name": fr["President's Name"],
                "poc_email": fr["email"],
                "video_link": fr["video"],
                "pic_link": fr["pic"]
                }
            )
print(count)    
print(result)

