import MarkdownRenderer from "@/components/legal/markdown";

export default function ChildSafetyPage() {

    const content = `

    - Respond to quizzes.
- Invite expert contribution to their questions or challenges.
- Access career opportunities.
- Get assessment or endorsement on various skills.
- Attend live online engagements.
- Create groups.
- Engage in group or one-on-one real-time chats.
- And many other Services in the category of UGC.

# 1.2 Changes or Updates

    `;

    return(
        <>
            <div className="w-full flex flex-col">
            <h1 className=" text-2xl md:text-[2.5em] font-extrabold text-gray-800">
              Budytalk Ethical Code
            </h1>
            <p className="text-gray-700">Effective January 4, 2021</p>

                         <div className="mt-5 markdown">
                      <MarkdownRenderer markdownContent={content}></MarkdownRenderer>
                    </div>
        </div>
        </>
    )
}
