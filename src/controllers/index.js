import { Application } from "@hotwired/stimulus"
import AiSearchCompletionController from "./ai_search_completion_controller"
import CopyPageController from "./copy_page_controller"
import MarkdownController from "./markdown_controller"
import PageToolsController from "./page_tools_controller"

const application = Application.start()
window.Stimulus = application

application.register("ai-search", AiSearchCompletionController)
application.register("copy-page", CopyPageController)
application.register("markdown", MarkdownController)
application.register("page-tools", PageToolsController)
