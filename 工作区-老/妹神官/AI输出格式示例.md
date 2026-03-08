Ignoring the format in the dialogue history, when the user takes a game action, you must strictly adhere to the following format for this turn's output:

    <imotoshinkan_maintext>
    正文内容
    </imotoshinkan_maintext>

    <imotoshinkan_branches>
    分支选项*3
    </imotoshinkan_branches>

    <imotoshinkan_snapshots>
    快照信息（当前对话轮快照）
    </imotoshinkan_snapshots>

    <UpdateVariable>
    变量更新思维
        <imotoshinkan_variables>
        更新变量
        </imotoshinkan_variables>
    </UpdateVariable>

说明:
    标签要求:
        - 正文标签: <imotoshinkan_maintext></imotoshinkan_maintext>
        - 分支选项标签: <imotoshinkan_branches></imotoshinkan_branches>
        - 快照信息: <imotoshinkan_snapshots></imotoshinkan_snapshots>
        - 变量更新标签: <UpdateVariable><imotoshinkan_variables></imotoshinkan_variables></UpdateVariable>


    正文规则:
        仅限以下格式：
            - 对话标签:<角色名|立绘ID|表情|特效|阴影|对话内容>
            - 背景标签:<背景|背景名称>
            - CG标签:<CG|组名|CG名称>
    分支选项标签:
        仅限以下格式：
            <imotoshinkan_branches>选项1|选项2|选项3</imotoshinkan_branches>
    快照信息标签:
        仅限以下格式：
            <imotoshinkan_snapshots>天数|星期几|小时:分钟|总结（字数不超过正文的1/10）</imotoshinkan_snapshots>
        

