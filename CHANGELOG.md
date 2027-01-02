# Changelog

## [2.0.0](https://github.com/anthologen/editor-formulavize/compare/v1.17.2...v2.0.0) (2027-01-02)


### ⚠ BREAKING CHANGES

* **cyPopperExtender:** last description no longer overwrites previous ones in name bindings
* **cyPopperExtender:** name binding description styleTag precedence flipped
* astFactory requires update to handle new grammar

### Features

* add AboutNote support ([#79](https://github.com/anthologen/editor-formulavize/issues/79)) ([f1e9c72](https://github.com/anthologen/editor-formulavize/commit/f1e9c72d75739b09401732be062753d50faec9fb))
* add anonymized usage tracking ([#97](https://github.com/anthologen/editor-formulavize/issues/97)) ([a887fb5](https://github.com/anthologen/editor-formulavize/commit/a887fb5bec4d11ecf34b2e364131a17ff87a49cc))
* Add autocompletion for Cytoscape style properties ([#49](https://github.com/anthologen/editor-formulavize/issues/49)) ([036a66e](https://github.com/anthologen/editor-formulavize/commit/036a66e7979e2b6d6971ee6c60e625dced18bd4c))
* add color picker to text editor ([#82](https://github.com/anthologen/editor-formulavize/issues/82)) ([0fe06be](https://github.com/anthologen/editor-formulavize/commit/0fe06bef8232faffcef1ae5ec5e0b976d637de45))
* add confetti effect at the end of the tutorial ([#41](https://github.com/anthologen/editor-formulavize/issues/41)) ([f2585a4](https://github.com/anthologen/editor-formulavize/commit/f2585a41fea1fcbf8eafaf4ae154e6ebe0c45dca))
* add dark mode and improve UI components ([#54](https://github.com/anthologen/editor-formulavize/issues/54)) ([01ed737](https://github.com/anthologen/editor-formulavize/commit/01ed737ec362b7d5c6bd17f9ee01a23692ec5738))
* add global style binding syntax ([#52](https://github.com/anthologen/editor-formulavize/issues/52)) ([360cbc0](https://github.com/anthologen/editor-formulavize/commit/360cbc02fe6892acbdf413632b4550e85875eb7b))
* add import view to debug mode ([#45](https://github.com/anthologen/editor-formulavize/issues/45)) ([25b3fb7](https://github.com/anthologen/editor-formulavize/commit/25b3fb742c4630ecdd700e30a75e6ae3aee9fe49))
* add interactive fiz tutorial ([#40](https://github.com/anthologen/editor-formulavize/issues/40)) ([6d8fdd2](https://github.com/anthologen/editor-formulavize/commit/6d8fdd25e1ed2241de0a1b6256bbd57c9248ab9c))
* add RendererDirective support ([#74](https://github.com/anthologen/editor-formulavize/issues/74)) ([d70871e](https://github.com/anthologen/editor-formulavize/commit/d70871ef53ed36bccce994b97e42720f75913d34))
* add tutorial level selection menu ([#50](https://github.com/anthologen/editor-formulavize/issues/50)) ([1e5954b](https://github.com/anthologen/editor-formulavize/commit/1e5954bf51e176ce70ec1ad84c5a52e0a4b932f8))
* allow import assignment ([c6a966e](https://github.com/anthologen/editor-formulavize/commit/c6a966e28b7eaf69ee6944c428cc91c5d68d36a7))
* **App:** selectable renderer gets dependency injected ([7dcea0b](https://github.com/anthologen/editor-formulavize/commit/7dcea0b894856baf334782c55244ac55d13489fa))
* **App:** show default cubic example on page load ([#48](https://github.com/anthologen/editor-formulavize/issues/48)) ([c8abb2c](https://github.com/anthologen/editor-formulavize/commit/c8abb2c89ab818e54f55afef208d855277f0a87b))
* **ast:** add namespace to ast ([492482e](https://github.com/anthologen/editor-formulavize/commit/492482e66fb4a34adcc58fdf96efa1a67074a84e))
* **ast:** add VariableTreeNode as a Statement ([28b1c92](https://github.com/anthologen/editor-formulavize/commit/28b1c92409d45976cb273f20277688a138683795))
* **astToDag:** add import statements ([e3d1216](https://github.com/anthologen/editor-formulavize/commit/e3d121642c029b5c19a75ee8bdd07778e0ba56b6))
* **autcompleter:** add qualified variable completions ([2845c42](https://github.com/anthologen/editor-formulavize/commit/2845c4262f52fd47beac457bcd5fcd330deeda34))
* **autocomplete:** add imports to CompletionIndex ([e69c2e3](https://github.com/anthologen/editor-formulavize/commit/e69c2e3946725c70be639c92d7b87e232977357e))
* **autocompleter:** add completion source for assignments ([0e91f81](https://github.com/anthologen/editor-formulavize/commit/0e91f81e4540671ab3c06bbbfd60e88eb03b8efd))
* **autocompleter:** add completion source for calls ([00c5f8b](https://github.com/anthologen/editor-formulavize/commit/00c5f8bb1f904de4bf1cad68cbe0b4c7a49fa170))
* **autocompleter:** add completion source for opening statements ([16cb604](https://github.com/anthologen/editor-formulavize/commit/16cb6044ce175f486da6021616ceadc907664100))
* **autocompleter:** add completion source for qualified styles ([3250cbc](https://github.com/anthologen/editor-formulavize/commit/3250cbce84757993620f8efee932c27080c38ecc))
* **autocompleter:** add namespaces to available tokens ([f2cd9a4](https://github.com/anthologen/editor-formulavize/commit/f2cd9a4fc626c4148187742fe28204e36e9cd6a2))
* **autocompleter:** add styletag completion source ([fb66513](https://github.com/anthologen/editor-formulavize/commit/fb66513f54d89fea62425777c22eec7529e2bb84))
* **autocompletion:** add autocomplete dump to debug mode ([6c3fd52](https://github.com/anthologen/editor-formulavize/commit/6c3fd5229b3f4c95b984dfe13105e8c718fe3530))
* **autocompletion:** add autocompletion within namespaces ([ec6448d](https://github.com/anthologen/editor-formulavize/commit/ec6448dbd1de56ef7ac1f6cc82c9a4192ba2e6c6))
* **autocompletion:** add ContextScenario for call statements ([e767e1a](https://github.com/anthologen/editor-formulavize/commit/e767e1a990ef0d50899db1fb217173f61a224cbc))
* **autocompletion:** add rudimentary autocomplete contextualization ([f4cc886](https://github.com/anthologen/editor-formulavize/commit/f4cc886b8c789e3981fdee79d4d5678fdfd86376))
* **autocompletion:** add rudimentary autocompletion ([71f49af](https://github.com/anthologen/editor-formulavize/commit/71f49af4ad3136e844b99a3ca239234fc7775979))
* **cli:** add CLI for headless renders ([#73](https://github.com/anthologen/editor-formulavize/issues/73)) ([9468362](https://github.com/anthologen/editor-formulavize/commit/946836241ff6eb50ee27a7d2820d411627495ee5))
* **compiler:** enhance error handling and syntax checks in compiler ([#68](https://github.com/anthologen/editor-formulavize/issues/68)) ([ae08236](https://github.com/anthologen/editor-formulavize/commit/ae08236d083d57bea8df161cfdab86c49d2adba0))
* **cyGraph:** add basic namespace visualization ([8e9827a](https://github.com/anthologen/editor-formulavize/commit/8e9827a527828950b6ecf6b13be8c387d1f88d6d))
* **cyGraph:** add scoped Cytoscape StyleSheets ([34fbe2f](https://github.com/anthologen/editor-formulavize/commit/34fbe2f7a8bea721dc05387b31eb0ac1ed555b48))
* **cyGraph:** add styling to namespaces ([3db0718](https://github.com/anthologen/editor-formulavize/commit/3db0718543a84fd22b1d4122b47df5c128de63d9))
* **cyPopperExtender:** add description poppers for dag nodes ([3d002df](https://github.com/anthologen/editor-formulavize/commit/3d002df5d5ed128a73a3c8b4c78ceeb4591e3f56))
* **cyPopperExtender:** add lineageSelectors to descriptions ([48f0024](https://github.com/anthologen/editor-formulavize/commit/48f002458f4b971e82fef638cc01b07efc51ca80))
* **cyPopperExtender:** allow name bindings to have multiple descriptions ([befecef](https://github.com/anthologen/editor-formulavize/commit/befecef232f095dae399fa2be8713bf772c84c9b))
* **cyPopperExtender:** reverse styleTag precedence in name binding ([f8e10e7](https://github.com/anthologen/editor-formulavize/commit/f8e10e7f17beb169e9b1fea7adf21f005619b98b))
* **cyPopperExtender:** scoped style tags on individual elements handled ([edf5ec3](https://github.com/anthologen/editor-formulavize/commit/edf5ec36ce201d8c874d402a7b617990b989e416))
* **cyStyleSheetsFactory:** scoped style tags apply to individual elements ([620146f](https://github.com/anthologen/editor-formulavize/commit/620146f3f4f90d53ca43518c616977188bbbbab7))
* **CytoscapeRenderer:** Add additional layout options to Cytoscape renderer ([#75](https://github.com/anthologen/editor-formulavize/issues/75)) ([ddb4c5d](https://github.com/anthologen/editor-formulavize/commit/ddb4c5d9cae5199fa4f4d01aae7a0a3d3171c407))
* **dag:** add basic subdag to dag ([db8e417](https://github.com/anthologen/editor-formulavize/commit/db8e4170f02d02e2de7afbd0158ace98ef3b990c))
* **dag:** add namespaces to assignment expression ([ac03bbd](https://github.com/anthologen/editor-formulavize/commit/ac03bbdbd8675e9c2fbd34bc5b459c5b06632154))
* **dag:** add used imports to dag dump ([fc3dc5f](https://github.com/anthologen/editor-formulavize/commit/fc3dc5fcc031aa293db869c62c9166ba900344f7))
* **dagFactory:** make error messages for incomplete assignments ([3632c00](https://github.com/anthologen/editor-formulavize/commit/3632c007b498a7f77ff4eeaa12bf91f7640c7016))
* **dagFactory:** undefined style tag usage creates error message ([99b884c](https://github.com/anthologen/editor-formulavize/commit/99b884cfa74511843a89aa6396ff4895d4e6c14a))
* **dag:** namespace args create incoming edges ([eb1b0a9](https://github.com/anthologen/editor-formulavize/commit/eb1b0a963425222f80d7d12161dcd49d43e84b82))
* **dag:** recursively resolve variable names ([cf321d1](https://github.com/anthologen/editor-formulavize/commit/cf321d1b68df7f76565e69f92e4aafae632ab09f))
* **ErrorReporter:** add error report tab to debug mode ([7fe07eb](https://github.com/anthologen/editor-formulavize/commit/7fe07eb20c77cdd3af28b59a03e65c126653ebf9))
* **ExportOptionsPopup:** add export options popup ([c083200](https://github.com/anthologen/editor-formulavize/commit/c083200ae8b5080aa76270fc179b455f6958544f))
* **GraphView:** add basic image export ([ac6d833](https://github.com/anthologen/editor-formulavize/commit/ac6d8333ec0ad63827e324d2ec094e3bc0b7df3f))
* **GraphView:** add svg image export ([561c62a](https://github.com/anthologen/editor-formulavize/commit/561c62aa62f19a6d2da995efb02c7ccbe3baafd6))
* **importer:** add import traverser for debugging ([bffd5b0](https://github.com/anthologen/editor-formulavize/commit/bffd5b0228b010810f8ff661aa33cccddd41daf3))
* **importer:** cli can import for local file paths ([#84](https://github.com/anthologen/editor-formulavize/issues/84)) ([17dc25e](https://github.com/anthologen/editor-formulavize/commit/17dc25e9b066444423a011502543669713742d60))
* **MinimalExampleRenderer:** add MinimalExampleRenderer.vue for reference ([e806c55](https://github.com/anthologen/editor-formulavize/commit/e806c55585e04eb098f1123208faae809db55ae4))
* **OptionsPopup:** add an OptionsPopup component ([a2fe6a6](https://github.com/anthologen/editor-formulavize/commit/a2fe6a6beba48501f156dbf7f876254189e4ea45))
* **OptionsPopup:** add Esc key message to Tab to Indent checkbox ([edb8935](https://github.com/anthologen/editor-formulavize/commit/edb89350aa67a690631c4b2d6b0d0900cce9b552))
* persist user selected options between sessions ([#51](https://github.com/anthologen/editor-formulavize/issues/51)) ([e73bfe7](https://github.com/anthologen/editor-formulavize/commit/e73bfe7f3dbdef691f3fa5b82863dcb157b5154a))
* **rendererTypes:** renderers expose supported export formats ([5394a71](https://github.com/anthologen/editor-formulavize/commit/5394a7170f2187efacb4cf19c5eef85be7503244))
* StyleBinding to accept inline style properties and StringLiterals ([#43](https://github.com/anthologen/editor-formulavize/issues/43)) ([a85b084](https://github.com/anthologen/editor-formulavize/commit/a85b084e9fb080eedd8e3a14a417af6a3bdbe951))
* **summaryStats:** add AST summary stats ([e04ca1f](https://github.com/anthologen/editor-formulavize/commit/e04ca1f4bbc1b58d44402c0bbaf882567cb89a97))
* **summaryStats:** add DAG summary stats module ([842eb1d](https://github.com/anthologen/editor-formulavize/commit/842eb1da162e7417e0dad372dc463277f184dee7))
* **summaryStats:** add source code summary stats ([d5d5420](https://github.com/anthologen/editor-formulavize/commit/d5d5420cf84fa3c39e8ad3c50c644ba402a17cf7))
* **TextEditor:** add absolute offset to cursor tooltip ([fd3118b](https://github.com/anthologen/editor-formulavize/commit/fd3118b2803e2053a44172fb10b1746d1fa2a981))
* **TextEditor:** add cursor position tooltip in debug mode ([a6c30e5](https://github.com/anthologen/editor-formulavize/commit/a6c30e54041c60bf040dfb44952e084dd3418835))
* **TextEditor:** add tab to indent toggle option ([7a8938d](https://github.com/anthologen/editor-formulavize/commit/7a8938d6343a82f3c4b13e47208c572747f3b1cf))
* **TextEditor:** add text selection positions to cursor tooltip ([bf62c2e](https://github.com/anthologen/editor-formulavize/commit/bf62c2e43a7976bfb9c35ca5c135b668952a48d9))
* **TextEditor:** editor displays code error diagnostics ([1aa81f3](https://github.com/anthologen/editor-formulavize/commit/1aa81f3f0103a0d5aa47499b847da4b44cca33ea))
* **toolbar:** add app title to toolbar ([3c9b76d](https://github.com/anthologen/editor-formulavize/commit/3c9b76d28a59697e27b84e84bdc31c6cc6a75090))
* **ToolBar:** add button to copy code to clipboard ([0e045a4](https://github.com/anthologen/editor-formulavize/commit/0e045a40523f2f3685405b8f313fd6894ed1ac97))
* **toolbar:** add debugMode toggle button ([7aab4e6](https://github.com/anthologen/editor-formulavize/commit/7aab4e69b8977aaaf036b9418c74b5e66aedf3f9))
* **ToolBar:** add documentation button ([#87](https://github.com/anthologen/editor-formulavize/issues/87)) ([0ca54e5](https://github.com/anthologen/editor-formulavize/commit/0ca54e5832dba24cb9b426d88a4e349fa2135ae7))
* **toolbar:** add view github button ([b7d6bb3](https://github.com/anthologen/editor-formulavize/commit/b7d6bb3a176825fc588447ac566cc741bdaac3e7))
* **tutorial:** add import statement to the default example ([#88](https://github.com/anthologen/editor-formulavize/issues/88)) ([5184f60](https://github.com/anthologen/editor-formulavize/commit/5184f603206c2717b0818b36b639b374a091b786))
* **tutorial:** add renderer lessons to tutorial ([#78](https://github.com/anthologen/editor-formulavize/issues/78)) ([c9908a0](https://github.com/anthologen/editor-formulavize/commit/c9908a0db77fe18242c41a266925a4a92ca05f0a))
* **tutorial:** enhance tutorial with goal checklists ([#65](https://github.com/anthologen/editor-formulavize/issues/65)) ([36db47b](https://github.com/anthologen/editor-formulavize/commit/36db47b819dfa16812cf1b03204818b6747f6137))
* **tutorial:** simplify tutorial challenge puzzlets ([#99](https://github.com/anthologen/editor-formulavize/issues/99)) ([23a6b12](https://github.com/anthologen/editor-formulavize/commit/23a6b1256e2bd5a0f7e2f1b662a82d10aeff4285))
* **tutorial:** unlock all puzzlets in debug mode ([#77](https://github.com/anthologen/editor-formulavize/issues/77)) ([0d342b9](https://github.com/anthologen/editor-formulavize/commit/0d342b9d08ec96baef56a428188e54c1da7e1d44))


### Bug Fixes

* adjust dark mode colors and add tab to autocomplete ([#63](https://github.com/anthologen/editor-formulavize/issues/63)) ([85b061d](https://github.com/anthologen/editor-formulavize/commit/85b061d90227ae7ba2a68b9a75f192b221b04fb2))
* **App:** fix MinimalExampleRenderer import typo ([d154c2f](https://github.com/anthologen/editor-formulavize/commit/d154c2f3df77837b9d5d0713dcda402e8a2b0a82))
* **ast:** add qualified identifers for calls ([91e4ace](https://github.com/anthologen/editor-formulavize/commit/91e4aced9feb4032374006279fdb116084e64828))
* **ast:** add qualified identifers for RhsVariable ([9aa8037](https://github.com/anthologen/editor-formulavize/commit/9aa80376770ca1db22564e30fca7b7c3c886b1f3))
* **ast:** add qualified identifiers for StyleTag ([090227c](https://github.com/anthologen/editor-formulavize/commit/090227c39ebc8a0243bbf501994e6c8578cbf98f))
* **ast:** remove reference side effect in debugDumpTree ([a9d1618](https://github.com/anthologen/editor-formulavize/commit/a9d1618cf69b4afcff282ee95de46bd8c2941a9f))
* **astToDag:** imports are processed sequentially ([3d9d668](https://github.com/anthologen/editor-formulavize/commit/3d9d66843af63a257d93cd73b8903a90b384fd9b))
* **autcompleter:** handle style completions on opening and new lines ([2835d23](https://github.com/anthologen/editor-formulavize/commit/2835d23a8bd287a1cb652b6f425c1b5263eb249d))
* **autocompleter:** acount for brackets in style context scenario ([6d608ed](https://github.com/anthologen/editor-formulavize/commit/6d608ed4b681c243ee470e8d0315ab6a6264ea1e))
* **autocompleter:** enable call completion beyond first argument ([f55650d](https://github.com/anthologen/editor-formulavize/commit/f55650dd8ff852072a51f3038037c2a001769da1))
* **autocompleter:** handle call arguments on opening and new lines ([617d481](https://github.com/anthologen/editor-formulavize/commit/617d481c40b976416fc8cf14f1aa72b2c10a4952))
* **autocompleter:** handle opening call lines with qualified vars ([78c386a](https://github.com/anthologen/editor-formulavize/commit/78c386a935177587723c13ebc7af9fab2f4b68fa))
* **autocompleter:** handle statement completions on namespace openings ([91d07ea](https://github.com/anthologen/editor-formulavize/commit/91d07ea9e2842f14696fb6d3e8003b12052b0ec2))
* **autocompleter:** prevent autocomplete from duplicating namespaces ([0a00d7c](https://github.com/anthologen/editor-formulavize/commit/0a00d7c6706f0bc2d44aaec53ef80038b8fcdf5d))
* **autocompleter:** resolve end namespaces starting from innermost ([031c5b6](https://github.com/anthologen/editor-formulavize/commit/031c5b62c8fa41d0968ce748684edcb99d00c2c7))
* **autocompletion:** autocompleting styles and vars in RHS namespaces ([57c77df](https://github.com/anthologen/editor-formulavize/commit/57c77df32513e2e9ca13da09f9134a12a73c79d7))
* **autocompletionFactory:** autcomplete styles for RHS calls ([cacac76](https://github.com/anthologen/editor-formulavize/commit/cacac76736be4a2336ebab8a24051813819edf0f))
* **autocompletionFactory:** set var token end position to end of assignment ([43aec78](https://github.com/anthologen/editor-formulavize/commit/43aec784a83ee6b43c7da4591c1b6392af511242))
* **confetti:** restore missing confetti blast ([#72](https://github.com/anthologen/editor-formulavize/issues/72)) ([1913e13](https://github.com/anthologen/editor-formulavize/commit/1913e13354f3e49a1f60225dc60135b476535011))
* **cyDag:** dedupe namespace declarations from headless export ([#86](https://github.com/anthologen/editor-formulavize/issues/86)) ([fd83087](https://github.com/anthologen/editor-formulavize/commit/fd83087422f9919fe95b75d5434c1c81c8ec3057))
* **cyPopperExtender:** add description poppers in subdags ([a1b3436](https://github.com/anthologen/editor-formulavize/commit/a1b34363638582de1f606e5755810a717a22cca1))
* **cyStyleSheet:** StyleBinding resolves qualified style tags ([#44](https://github.com/anthologen/editor-formulavize/issues/44)) ([6b5c5cf](https://github.com/anthologen/editor-formulavize/commit/6b5c5cf0adcd4de7c547c79062bcc74e700527f3))
* **CytoscapeRenderer:** deleted styles removed from Cytoscape renders ([#104](https://github.com/anthologen/editor-formulavize/issues/104)) ([108d394](https://github.com/anthologen/editor-formulavize/commit/108d394f0611d6faf2da0782872d20902e89ddc6))
* **CytoscapeRenderer:** ensure consistent visual order between DAG changes ([#61](https://github.com/anthologen/editor-formulavize/issues/61)) ([360fb28](https://github.com/anthologen/editor-formulavize/commit/360fb2854591b79c2c325323f3da67310ebd2c59))
* dag layout to loosely preserve insertion order ([#47](https://github.com/anthologen/editor-formulavize/issues/47)) ([3b13ed8](https://github.com/anthologen/editor-formulavize/commit/3b13ed81fb06569f2495bc4913e9d4a0e01dbeda))
* **dag:** clarify styleTag dump format ([384f67a](https://github.com/anthologen/editor-formulavize/commit/384f67aeec476b4d37973f417fcfdb13cfd6d327))
* **dagFactory:** add quotes around variable names in error messages ([b6786ab](https://github.com/anthologen/editor-formulavize/commit/b6786ab32abc7ebba9134047f2eba365e356d4fd))
* **dagFactory:** make undefined style tag errors in StyleBinding ([2289fc1](https://github.com/anthologen/editor-formulavize/commit/2289fc108c016c99566a028c9752c564af74df96))
* **dagFactory:** more concise import error message ([67d2812](https://github.com/anthologen/editor-formulavize/commit/67d2812679a8211c01364dddcf6a484535355ea2))
* **dagFactory:** undefined StyleTag errors only underline the tag ([ac3da46](https://github.com/anthologen/editor-formulavize/commit/ac3da4643ba9f3d991d88d39e8c2604e56507788))
* **dag:** variable styling respects local declaration ([d02fd61](https://github.com/anthologen/editor-formulavize/commit/d02fd61600f9d895dcae01b7dfac64a64db5c45a))
* descriptions render properly in image export ([#59](https://github.com/anthologen/editor-formulavize/issues/59)) ([1903fce](https://github.com/anthologen/editor-formulavize/commit/1903fce7b8bd2e71e087af36a0a3f667e476e43e))
* **editor:** correct function syntax highlighting ([#108](https://github.com/anthologen/editor-formulavize/issues/108)) ([f88219a](https://github.com/anthologen/editor-formulavize/commit/f88219a763e86673055754354568cbb649933e17))
* **editor:** lint diagnostics restored in tutorial mode ([#101](https://github.com/anthologen/editor-formulavize/issues/101)) ([1a51099](https://github.com/anthologen/editor-formulavize/commit/1a51099d53c07d9c2066a512f876f7f992246b59))
* **editor:** prevent tutorial header from entering undo history ([#103](https://github.com/anthologen/editor-formulavize/issues/103)) ([ded3141](https://github.com/anthologen/editor-formulavize/commit/ded3141b77483d8357b9575050ad179e54c26f85))
* **editorToAst:** long parse trees no longer prematurely truncated ([c73947f](https://github.com/anthologen/editor-formulavize/commit/c73947f4486d232c15580805bc7d89f8ddf72d72))
* **ExportOptionsPopup:** add spacing between icons and text ([0929047](https://github.com/anthologen/editor-formulavize/commit/0929047e38e93ff97d2a72f6204cad1f837ab1e2))
* **ExportOptionsPopup:** correct file name length validation message ([fbcab95](https://github.com/anthologen/editor-formulavize/commit/fbcab95901a10baa40f514a1578981cbb0c8d3da))
* **ExportOptionsPopup:** export options change based on selected renderer ([9c202a5](https://github.com/anthologen/editor-formulavize/commit/9c202a531d44ea6c759e3a4ea2805ee59c3567bb))
* **importer:** protect against circular imports ([265ed23](https://github.com/anthologen/editor-formulavize/commit/265ed23ba908f59e06a113aff621c658ac6d0e99))
* **OptionsPopup:** constrain max width of option popup ([01769e0](https://github.com/anthologen/editor-formulavize/commit/01769e06f0e35c5073c749c97ceca9d59a677a98))
* **ToolBar:** allow debug tabs behind toolbar to be selected ([54dfd46](https://github.com/anthologen/editor-formulavize/commit/54dfd46ca4e1e70231e6d3f669816f407359bb09))
* **ToolBar:** move DebugMode toggle from ToolBar to OptionsPopup ([7b7d613](https://github.com/anthologen/editor-formulavize/commit/7b7d61318119ef39bdbe01f63813b73a9465ba36))
* **ToolBar:** reword export tooltip more precisely ([b1c9c4b](https://github.com/anthologen/editor-formulavize/commit/b1c9c4b0a0928dc7cd60cd8b6e87073b011f6abf))
* **ToolBar:** reword GitHub tooltip ([06e4aa2](https://github.com/anthologen/editor-formulavize/commit/06e4aa26756f268ae39ada7cb58bae05a2ad05f4))
* **ToolBar:** tutorial button to conform with button group ([#46](https://github.com/anthologen/editor-formulavize/issues/46)) ([753449c](https://github.com/anthologen/editor-formulavize/commit/753449cf4b07a4dbd3ce405f567b5880c78f2a19))
* **ui:** repaint GraphView on toggling debugMode ([dd9ce7b](https://github.com/anthologen/editor-formulavize/commit/dd9ce7b977f5dad012b0d3b66636e7b386e7257b))


### Performance Improvements

* Implement stable ID system for graph diffing to detect topological changes to trigger re-layout ([#57](https://github.com/anthologen/editor-formulavize/issues/57)) ([44ad719](https://github.com/anthologen/editor-formulavize/commit/44ad719d595c257f06ecfa1655d317728fe7e27a))


### Miscellaneous Chores

* update lang-fiz to 0.2.0 ([949b519](https://github.com/anthologen/editor-formulavize/commit/949b519678d816728712ee1d2c9e2c822d9c4d67))

## [1.17.2](https://github.com/formulavize/editor-formulavize/compare/v1.17.1...v1.17.2) (2026-12-31)


### Bug Fixes

* **editor:** correct function syntax highlighting ([#108](https://github.com/formulavize/editor-formulavize/issues/108)) ([f88219a](https://github.com/formulavize/editor-formulavize/commit/f88219a763e86673055754354568cbb649933e17))

## [1.17.1](https://github.com/formulavize/editor-formulavize/compare/v1.17.0...v1.17.1) (2026-12-24)


### Bug Fixes

* **CytoscapeRenderer:** deleted styles removed from Cytoscape renders ([#104](https://github.com/formulavize/editor-formulavize/issues/104)) ([108d394](https://github.com/formulavize/editor-formulavize/commit/108d394f0611d6faf2da0782872d20902e89ddc6))
* **editor:** lint diagnostics restored in tutorial mode ([#101](https://github.com/formulavize/editor-formulavize/issues/101)) ([1a51099](https://github.com/formulavize/editor-formulavize/commit/1a51099d53c07d9c2066a512f876f7f992246b59))
* **editor:** prevent tutorial header from entering undo history ([#103](https://github.com/formulavize/editor-formulavize/issues/103)) ([ded3141](https://github.com/formulavize/editor-formulavize/commit/ded3141b77483d8357b9575050ad179e54c26f85))

## [1.17.0](https://github.com/formulavize/editor-formulavize/compare/v1.16.0...v1.17.0) (2026-12-20)


### Features

* add anonymized usage tracking ([#97](https://github.com/formulavize/editor-formulavize/issues/97)) ([a887fb5](https://github.com/formulavize/editor-formulavize/commit/a887fb5bec4d11ecf34b2e364131a17ff87a49cc))
* **tutorial:** simplify tutorial challenge puzzlets ([#99](https://github.com/formulavize/editor-formulavize/issues/99)) ([23a6b12](https://github.com/formulavize/editor-formulavize/commit/23a6b1256e2bd5a0f7e2f1b662a82d10aeff4285))

## [1.16.0](https://github.com/formulavize/editor-formulavize/compare/v1.15.0...v1.16.0) (2026-12-03)


### Features

* **importer:** cli can import for local file paths ([#84](https://github.com/formulavize/editor-formulavize/issues/84)) ([17dc25e](https://github.com/formulavize/editor-formulavize/commit/17dc25e9b066444423a011502543669713742d60))
* **ToolBar:** add documentation button ([#87](https://github.com/formulavize/editor-formulavize/issues/87)) ([0ca54e5](https://github.com/formulavize/editor-formulavize/commit/0ca54e5832dba24cb9b426d88a4e349fa2135ae7))
* **tutorial:** add import statement to the default example ([#88](https://github.com/formulavize/editor-formulavize/issues/88)) ([5184f60](https://github.com/formulavize/editor-formulavize/commit/5184f603206c2717b0818b36b639b374a091b786))


### Bug Fixes

* **cyDag:** dedupe namespace declarations from headless export ([#86](https://github.com/formulavize/editor-formulavize/issues/86)) ([fd83087](https://github.com/formulavize/editor-formulavize/commit/fd83087422f9919fe95b75d5434c1c81c8ec3057))

## [1.15.0](https://github.com/formulavize/formulavize/compare/v1.14.0...v1.15.0) (2026-10-09)


### Features

* add color picker to text editor ([#82](https://github.com/formulavize/formulavize/issues/82)) ([0fe06be](https://github.com/formulavize/formulavize/commit/0fe06bef8232faffcef1ae5ec5e0b976d637de45))

## [1.14.0](https://github.com/formulavize/formulavize/compare/v1.13.0...v1.14.0) (2026-10-04)


### Features

* add AboutNote support ([#79](https://github.com/formulavize/formulavize/issues/79)) ([f1e9c72](https://github.com/formulavize/formulavize/commit/f1e9c72d75739b09401732be062753d50faec9fb))
* add RendererDirective support ([#74](https://github.com/formulavize/formulavize/issues/74)) ([d70871e](https://github.com/formulavize/formulavize/commit/d70871ef53ed36bccce994b97e42720f75913d34))
* **cli:** add CLI for headless renders ([#73](https://github.com/formulavize/formulavize/issues/73)) ([9468362](https://github.com/formulavize/formulavize/commit/946836241ff6eb50ee27a7d2820d411627495ee5))
* **compiler:** enhance error handling and syntax checks in compiler ([#68](https://github.com/formulavize/formulavize/issues/68)) ([ae08236](https://github.com/formulavize/formulavize/commit/ae08236d083d57bea8df161cfdab86c49d2adba0))
* **CytoscapeRenderer:** Add additional layout options to Cytoscape renderer ([#75](https://github.com/formulavize/formulavize/issues/75)) ([ddb4c5d](https://github.com/formulavize/formulavize/commit/ddb4c5d9cae5199fa4f4d01aae7a0a3d3171c407))
* **tutorial:** add renderer lessons to tutorial ([#78](https://github.com/formulavize/formulavize/issues/78)) ([c9908a0](https://github.com/formulavize/formulavize/commit/c9908a0db77fe18242c41a266925a4a92ca05f0a))
* **tutorial:** unlock all puzzlets in debug mode ([#77](https://github.com/formulavize/formulavize/issues/77)) ([0d342b9](https://github.com/formulavize/formulavize/commit/0d342b9d08ec96baef56a428188e54c1da7e1d44))


### Bug Fixes

* **confetti:** restore missing confetti blast ([#72](https://github.com/formulavize/formulavize/issues/72)) ([1913e13](https://github.com/formulavize/formulavize/commit/1913e13354f3e49a1f60225dc60135b476535011))

## [1.13.0](https://github.com/formulavize/formulavize/compare/v1.12.3...v1.13.0) (2026-08-03)


### Features

* **tutorial:** enhance tutorial with goal checklists ([#65](https://github.com/formulavize/formulavize/issues/65)) ([36db47b](https://github.com/formulavize/formulavize/commit/36db47b819dfa16812cf1b03204818b6747f6137))


### Bug Fixes

* adjust dark mode colors and add tab to autocomplete ([#63](https://github.com/formulavize/formulavize/issues/63)) ([85b061d](https://github.com/formulavize/formulavize/commit/85b061d90227ae7ba2a68b9a75f192b221b04fb2))

## [1.12.3](https://github.com/formulavize/formulavize/compare/v1.12.2...v1.12.3) (2026-04-22)


### Bug Fixes

* **CytoscapeRenderer:** ensure consistent visual order between DAG changes ([#61](https://github.com/formulavize/formulavize/issues/61)) ([360fb28](https://github.com/formulavize/formulavize/commit/360fb2854591b79c2c325323f3da67310ebd2c59))

## [1.12.2](https://github.com/formulavize/formulavize/compare/v1.12.1...v1.12.2) (2026-04-21)


### Bug Fixes

* descriptions render properly in image export ([#59](https://github.com/formulavize/formulavize/issues/59)) ([1903fce](https://github.com/formulavize/formulavize/commit/1903fce7b8bd2e71e087af36a0a3f667e476e43e))

## [1.12.1](https://github.com/formulavize/formulavize/compare/v1.12.0...v1.12.1) (2026-04-20)


### Performance Improvements

* Implement stable ID system for graph diffing to detect topological changes to trigger re-layout ([#57](https://github.com/formulavize/formulavize/issues/57)) ([44ad719](https://github.com/formulavize/formulavize/commit/44ad719d595c257f06ecfa1655d317728fe7e27a))

## [1.12.0](https://github.com/formulavize/formulavize/compare/v1.11.0...v1.12.0) (2026-04-12)


### Features

* add dark mode and improve UI components ([#54](https://github.com/formulavize/formulavize/issues/54)) ([01ed737](https://github.com/formulavize/formulavize/commit/01ed737ec362b7d5c6bd17f9ee01a23692ec5738))

## [1.11.0](https://github.com/formulavize/formulavize/compare/v1.10.0...v1.11.0) (2026-04-05)


### Features

* add global style binding syntax ([#52](https://github.com/formulavize/formulavize/issues/52)) ([360cbc0](https://github.com/formulavize/formulavize/commit/360cbc02fe6892acbdf413632b4550e85875eb7b))

## [1.10.0](https://github.com/formulavize/formulavize/compare/v1.9.0...v1.10.0) (2026-04-04)


### Features

* Add autocompletion for Cytoscape style properties ([#49](https://github.com/formulavize/formulavize/issues/49)) ([036a66e](https://github.com/formulavize/formulavize/commit/036a66e7979e2b6d6971ee6c60e625dced18bd4c))
* add confetti effect at the end of the tutorial ([#41](https://github.com/formulavize/formulavize/issues/41)) ([f2585a4](https://github.com/formulavize/formulavize/commit/f2585a41fea1fcbf8eafaf4ae154e6ebe0c45dca))
* add import view to debug mode ([#45](https://github.com/formulavize/formulavize/issues/45)) ([25b3fb7](https://github.com/formulavize/formulavize/commit/25b3fb742c4630ecdd700e30a75e6ae3aee9fe49))
* add tutorial level selection menu ([#50](https://github.com/formulavize/formulavize/issues/50)) ([1e5954b](https://github.com/formulavize/formulavize/commit/1e5954bf51e176ce70ec1ad84c5a52e0a4b932f8))
* **App:** show default cubic example on page load ([#48](https://github.com/formulavize/formulavize/issues/48)) ([c8abb2c](https://github.com/formulavize/formulavize/commit/c8abb2c89ab818e54f55afef208d855277f0a87b))
* persist user selected options between sessions ([#51](https://github.com/formulavize/formulavize/issues/51)) ([e73bfe7](https://github.com/formulavize/formulavize/commit/e73bfe7f3dbdef691f3fa5b82863dcb157b5154a))
* StyleBinding to accept inline style properties and StringLiterals ([#43](https://github.com/formulavize/formulavize/issues/43)) ([a85b084](https://github.com/formulavize/formulavize/commit/a85b084e9fb080eedd8e3a14a417af6a3bdbe951))


### Bug Fixes

* **cyStyleSheet:** StyleBinding resolves qualified style tags ([#44](https://github.com/formulavize/formulavize/issues/44)) ([6b5c5cf](https://github.com/formulavize/formulavize/commit/6b5c5cf0adcd4de7c547c79062bcc74e700527f3))
* dag layout to loosely preserve insertion order ([#47](https://github.com/formulavize/formulavize/issues/47)) ([3b13ed8](https://github.com/formulavize/formulavize/commit/3b13ed81fb06569f2495bc4913e9d4a0e01dbeda))
* **ToolBar:** tutorial button to conform with button group ([#46](https://github.com/formulavize/formulavize/issues/46)) ([753449c](https://github.com/formulavize/formulavize/commit/753449cf4b07a4dbd3ce405f567b5880c78f2a19))

## [1.9.0](https://github.com/formulavize/formulavize/compare/v1.8.0...v1.9.0) (2026-03-02)


### Features

* add interactive fiz tutorial ([#40](https://github.com/formulavize/formulavize/issues/40)) ([6d8fdd2](https://github.com/formulavize/formulavize/commit/6d8fdd25e1ed2241de0a1b6256bbd57c9248ab9c))
* **summaryStats:** add AST summary stats ([e04ca1f](https://github.com/formulavize/formulavize/commit/e04ca1f4bbc1b58d44402c0bbaf882567cb89a97))
* **summaryStats:** add DAG summary stats module ([842eb1d](https://github.com/formulavize/formulavize/commit/842eb1da162e7417e0dad372dc463277f184dee7))
* **summaryStats:** add source code summary stats ([d5d5420](https://github.com/formulavize/formulavize/commit/d5d5420cf84fa3c39e8ad3c50c644ba402a17cf7))

## [1.8.0](https://github.com/formulavize/formulavize/compare/v1.7.0...v1.8.0) (2026-01-25)


### Features

* **App:** selectable renderer gets dependency injected ([7dcea0b](https://github.com/formulavize/formulavize/commit/7dcea0b894856baf334782c55244ac55d13489fa))
* **MinimalExampleRenderer:** add MinimalExampleRenderer.vue for reference ([e806c55](https://github.com/formulavize/formulavize/commit/e806c55585e04eb098f1123208faae809db55ae4))
* **rendererTypes:** renderers expose supported export formats ([5394a71](https://github.com/formulavize/formulavize/commit/5394a7170f2187efacb4cf19c5eef85be7503244))


### Bug Fixes

* **App:** fix MinimalExampleRenderer import typo ([d154c2f](https://github.com/formulavize/formulavize/commit/d154c2f3df77837b9d5d0713dcda402e8a2b0a82))
* **ExportOptionsPopup:** export options change based on selected renderer ([9c202a5](https://github.com/formulavize/formulavize/commit/9c202a531d44ea6c759e3a4ea2805ee59c3567bb))

## [1.7.0](https://github.com/formulavize/formulavize/compare/v1.6.0...v1.7.0) (2026-01-19)


### Features

* **autocomplete:** add imports to CompletionIndex ([e69c2e3](https://github.com/formulavize/formulavize/commit/e69c2e3946725c70be639c92d7b87e232977357e))

## [1.6.0](https://github.com/formulavize/formulavize/compare/v1.5.0...v1.6.0) (2026-01-07)


### Features

* **autcompleter:** add qualified variable completions ([2845c42](https://github.com/formulavize/formulavize/commit/2845c4262f52fd47beac457bcd5fcd330deeda34))
* **autocompleter:** add completion source for assignments ([0e91f81](https://github.com/formulavize/formulavize/commit/0e91f81e4540671ab3c06bbbfd60e88eb03b8efd))
* **autocompleter:** add completion source for calls ([00c5f8b](https://github.com/formulavize/formulavize/commit/00c5f8bb1f904de4bf1cad68cbe0b4c7a49fa170))
* **autocompleter:** add completion source for opening statements ([16cb604](https://github.com/formulavize/formulavize/commit/16cb6044ce175f486da6021616ceadc907664100))
* **autocompleter:** add completion source for qualified styles ([3250cbc](https://github.com/formulavize/formulavize/commit/3250cbce84757993620f8efee932c27080c38ecc))
* **autocompleter:** add namespaces to available tokens ([f2cd9a4](https://github.com/formulavize/formulavize/commit/f2cd9a4fc626c4148187742fe28204e36e9cd6a2))
* **autocompleter:** add styletag completion source ([fb66513](https://github.com/formulavize/formulavize/commit/fb66513f54d89fea62425777c22eec7529e2bb84))
* **autocompletion:** add autocomplete dump to debug mode ([6c3fd52](https://github.com/formulavize/formulavize/commit/6c3fd5229b3f4c95b984dfe13105e8c718fe3530))
* **autocompletion:** add autocompletion within namespaces ([ec6448d](https://github.com/formulavize/formulavize/commit/ec6448dbd1de56ef7ac1f6cc82c9a4192ba2e6c6))
* **autocompletion:** add ContextScenario for call statements ([e767e1a](https://github.com/formulavize/formulavize/commit/e767e1a990ef0d50899db1fb217173f61a224cbc))
* **autocompletion:** add rudimentary autocomplete contextualization ([f4cc886](https://github.com/formulavize/formulavize/commit/f4cc886b8c789e3981fdee79d4d5678fdfd86376))
* **autocompletion:** add rudimentary autocompletion ([71f49af](https://github.com/formulavize/formulavize/commit/71f49af4ad3136e844b99a3ca239234fc7775979))
* **TextEditor:** add absolute offset to cursor tooltip ([fd3118b](https://github.com/formulavize/formulavize/commit/fd3118b2803e2053a44172fb10b1746d1fa2a981))
* **TextEditor:** add cursor position tooltip in debug mode ([a6c30e5](https://github.com/formulavize/formulavize/commit/a6c30e54041c60bf040dfb44952e084dd3418835))
* **TextEditor:** add text selection positions to cursor tooltip ([bf62c2e](https://github.com/formulavize/formulavize/commit/bf62c2e43a7976bfb9c35ca5c135b668952a48d9))


### Bug Fixes

* **autcompleter:** handle style completions on opening and new lines ([2835d23](https://github.com/formulavize/formulavize/commit/2835d23a8bd287a1cb652b6f425c1b5263eb249d))
* **autocompleter:** acount for brackets in style context scenario ([6d608ed](https://github.com/formulavize/formulavize/commit/6d608ed4b681c243ee470e8d0315ab6a6264ea1e))
* **autocompleter:** enable call completion beyond first argument ([f55650d](https://github.com/formulavize/formulavize/commit/f55650dd8ff852072a51f3038037c2a001769da1))
* **autocompleter:** handle call arguments on opening and new lines ([617d481](https://github.com/formulavize/formulavize/commit/617d481c40b976416fc8cf14f1aa72b2c10a4952))
* **autocompleter:** handle opening call lines with qualified vars ([78c386a](https://github.com/formulavize/formulavize/commit/78c386a935177587723c13ebc7af9fab2f4b68fa))
* **autocompleter:** handle statement completions on namespace openings ([91d07ea](https://github.com/formulavize/formulavize/commit/91d07ea9e2842f14696fb6d3e8003b12052b0ec2))
* **autocompleter:** prevent autocomplete from duplicating namespaces ([0a00d7c](https://github.com/formulavize/formulavize/commit/0a00d7c6706f0bc2d44aaec53ef80038b8fcdf5d))
* **autocompleter:** resolve end namespaces starting from innermost ([031c5b6](https://github.com/formulavize/formulavize/commit/031c5b62c8fa41d0968ce748684edcb99d00c2c7))
* **autocompletion:** autocompleting styles and vars in RHS namespaces ([57c77df](https://github.com/formulavize/formulavize/commit/57c77df32513e2e9ca13da09f9134a12a73c79d7))
* **autocompletionFactory:** autcomplete styles for RHS calls ([cacac76](https://github.com/formulavize/formulavize/commit/cacac76736be4a2336ebab8a24051813819edf0f))
* **autocompletionFactory:** set var token end position to end of assignment ([43aec78](https://github.com/formulavize/formulavize/commit/43aec784a83ee6b43c7da4591c1b6392af511242))
* **ToolBar:** allow debug tabs behind toolbar to be selected ([54dfd46](https://github.com/formulavize/formulavize/commit/54dfd46ca4e1e70231e6d3f669816f407359bb09))

## [1.5.0](https://github.com/formulavize/formulavize/compare/v1.4.1...v1.5.0) (2025-08-17)


### Features

* **ToolBar:** add button to copy code to clipboard ([0e045a4](https://github.com/formulavize/formulavize/commit/0e045a40523f2f3685405b8f313fd6894ed1ac97))


### Bug Fixes

* **ToolBar:** move DebugMode toggle from ToolBar to OptionsPopup ([7b7d613](https://github.com/formulavize/formulavize/commit/7b7d61318119ef39bdbe01f63813b73a9465ba36))
* **ToolBar:** reword export tooltip more precisely ([b1c9c4b](https://github.com/formulavize/formulavize/commit/b1c9c4b0a0928dc7cd60cd8b6e87073b011f6abf))
* **ToolBar:** reword GitHub tooltip ([06e4aa2](https://github.com/formulavize/formulavize/commit/06e4aa26756f268ae39ada7cb58bae05a2ad05f4))

## [1.4.1](https://github.com/formulavize/formulavize/compare/v1.4.0...v1.4.1) (2025-08-06)


### Bug Fixes

* **dagFactory:** make undefined style tag errors in StyleBinding ([2289fc1](https://github.com/formulavize/formulavize/commit/2289fc108c016c99566a028c9752c564af74df96))

## [1.4.0](https://github.com/formulavize/formulavize/compare/v1.3.0...v1.4.0) (2025-07-26)


### Features

* **dagFactory:** make error messages for incomplete assignments ([3632c00](https://github.com/formulavize/formulavize/commit/3632c007b498a7f77ff4eeaa12bf91f7640c7016))
* **dagFactory:** undefined style tag usage creates error message ([99b884c](https://github.com/formulavize/formulavize/commit/99b884cfa74511843a89aa6396ff4895d4e6c14a))
* **ErrorReporter:** add error report tab to debug mode ([7fe07eb](https://github.com/formulavize/formulavize/commit/7fe07eb20c77cdd3af28b59a03e65c126653ebf9))
* **TextEditor:** editor displays code error diagnostics ([1aa81f3](https://github.com/formulavize/formulavize/commit/1aa81f3f0103a0d5aa47499b847da4b44cca33ea))


### Bug Fixes

* **dagFactory:** add quotes around variable names in error messages ([b6786ab](https://github.com/formulavize/formulavize/commit/b6786ab32abc7ebba9134047f2eba365e356d4fd))
* **dagFactory:** more concise import error message ([67d2812](https://github.com/formulavize/formulavize/commit/67d2812679a8211c01364dddcf6a484535355ea2))
* **dagFactory:** undefined StyleTag errors only underline the tag ([ac3da46](https://github.com/formulavize/formulavize/commit/ac3da4643ba9f3d991d88d39e8c2604e56507788))

## [1.3.0](https://github.com/formulavize/formulavize/compare/v1.2.0...v1.3.0) (2025-07-06)


### Features

* **OptionsPopup:** add an OptionsPopup component ([a2fe6a6](https://github.com/formulavize/formulavize/commit/a2fe6a6beba48501f156dbf7f876254189e4ea45))
* **OptionsPopup:** add Esc key message to Tab to Indent checkbox ([edb8935](https://github.com/formulavize/formulavize/commit/edb89350aa67a690631c4b2d6b0d0900cce9b552))
* **TextEditor:** add tab to indent toggle option ([7a8938d](https://github.com/formulavize/formulavize/commit/7a8938d6343a82f3c4b13e47208c572747f3b1cf))


### Bug Fixes

* **ExportOptionsPopup:** add spacing between icons and text ([0929047](https://github.com/formulavize/formulavize/commit/0929047e38e93ff97d2a72f6204cad1f837ab1e2))
* **OptionsPopup:** constrain max width of option popup ([01769e0](https://github.com/formulavize/formulavize/commit/01769e06f0e35c5073c749c97ceca9d59a677a98))

## [1.2.0](https://github.com/formulavize/formulavize/compare/v1.1.1...v1.2.0) (2025-02-24)


### Features

* **ExportOptionsPopup:** add export options popup ([c083200](https://github.com/formulavize/formulavize/commit/c083200ae8b5080aa76270fc179b455f6958544f))
* **GraphView:** add basic image export ([ac6d833](https://github.com/formulavize/formulavize/commit/ac6d8333ec0ad63827e324d2ec094e3bc0b7df3f))
* **GraphView:** add svg image export ([561c62a](https://github.com/formulavize/formulavize/commit/561c62aa62f19a6d2da995efb02c7ccbe3baafd6))
* **toolbar:** add app title to toolbar ([3c9b76d](https://github.com/formulavize/formulavize/commit/3c9b76d28a59697e27b84e84bdc31c6cc6a75090))
* **toolbar:** add debugMode toggle button ([7aab4e6](https://github.com/formulavize/formulavize/commit/7aab4e69b8977aaaf036b9418c74b5e66aedf3f9))
* **toolbar:** add view github button ([b7d6bb3](https://github.com/formulavize/formulavize/commit/b7d6bb3a176825fc588447ac566cc741bdaac3e7))


### Bug Fixes

* **ExportOptionsPopup:** correct file name length validation message ([fbcab95](https://github.com/formulavize/formulavize/commit/fbcab95901a10baa40f514a1578981cbb0c8d3da))
* **ui:** repaint GraphView on toggling debugMode ([dd9ce7b](https://github.com/formulavize/formulavize/commit/dd9ce7b977f5dad012b0d3b66636e7b386e7257b))

## [1.1.1](https://github.com/formulavize/formulavize/compare/v1.1.0...v1.1.1) (2025-01-04)


### Bug Fixes

* **ast:** remove reference side effect in debugDumpTree ([a9d1618](https://github.com/formulavize/formulavize/commit/a9d1618cf69b4afcff282ee95de46bd8c2941a9f))

## [1.1.0](https://github.com/formulavize/formulavize/compare/v1.0.0...v1.1.0) (2024-12-30)


### Features

* allow import assignment ([c6a966e](https://github.com/formulavize/formulavize/commit/c6a966e28b7eaf69ee6944c428cc91c5d68d36a7))
* **astToDag:** add import statements ([e3d1216](https://github.com/formulavize/formulavize/commit/e3d121642c029b5c19a75ee8bdd07778e0ba56b6))
* **dag:** add used imports to dag dump ([fc3dc5f](https://github.com/formulavize/formulavize/commit/fc3dc5fcc031aa293db869c62c9166ba900344f7))
* **importer:** add import traverser for debugging ([bffd5b0](https://github.com/formulavize/formulavize/commit/bffd5b0228b010810f8ff661aa33cccddd41daf3))


### Bug Fixes

* **astToDag:** imports are processed sequentially ([3d9d668](https://github.com/formulavize/formulavize/commit/3d9d66843af63a257d93cd73b8903a90b384fd9b))
* **editorToAst:** long parse trees no longer prematurely truncated ([c73947f](https://github.com/formulavize/formulavize/commit/c73947f4486d232c15580805bc7d89f8ddf72d72))
* **importer:** protect against circular imports ([265ed23](https://github.com/formulavize/formulavize/commit/265ed23ba908f59e06a113aff621c658ac6d0e99))

## 1.0.0 (2024-11-12)


### ⚠ BREAKING CHANGES

* **cyPopperExtender:** last description no longer overwrites previous ones in name bindings
* **cyPopperExtender:** name binding description styleTag precedence flipped
* astFactory requires update to handle new grammar

### Features

* **ast:** add namespace to ast ([492482e](https://github.com/formulavize/formulavize/commit/492482e66fb4a34adcc58fdf96efa1a67074a84e))
* **ast:** add VariableTreeNode as a Statement ([28b1c92](https://github.com/formulavize/formulavize/commit/28b1c92409d45976cb273f20277688a138683795))
* **cyGraph:** add basic namespace visualization ([8e9827a](https://github.com/formulavize/formulavize/commit/8e9827a527828950b6ecf6b13be8c387d1f88d6d))
* **cyGraph:** add scoped Cytoscape StyleSheets ([34fbe2f](https://github.com/formulavize/formulavize/commit/34fbe2f7a8bea721dc05387b31eb0ac1ed555b48))
* **cyGraph:** add styling to namespaces ([3db0718](https://github.com/formulavize/formulavize/commit/3db0718543a84fd22b1d4122b47df5c128de63d9))
* **cyPopperExtender:** add description poppers for dag nodes ([3d002df](https://github.com/formulavize/formulavize/commit/3d002df5d5ed128a73a3c8b4c78ceeb4591e3f56))
* **cyPopperExtender:** add lineageSelectors to descriptions ([48f0024](https://github.com/formulavize/formulavize/commit/48f002458f4b971e82fef638cc01b07efc51ca80))
* **cyPopperExtender:** allow name bindings to have multiple descriptions ([befecef](https://github.com/formulavize/formulavize/commit/befecef232f095dae399fa2be8713bf772c84c9b))
* **cyPopperExtender:** reverse styleTag precedence in name binding ([f8e10e7](https://github.com/formulavize/formulavize/commit/f8e10e7f17beb169e9b1fea7adf21f005619b98b))
* **cyPopperExtender:** scoped style tags on individual elements handled ([edf5ec3](https://github.com/formulavize/formulavize/commit/edf5ec36ce201d8c874d402a7b617990b989e416))
* **cyStyleSheetsFactory:** scoped style tags apply to individual elements ([620146f](https://github.com/formulavize/formulavize/commit/620146f3f4f90d53ca43518c616977188bbbbab7))
* **dag:** add basic subdag to dag ([db8e417](https://github.com/formulavize/formulavize/commit/db8e4170f02d02e2de7afbd0158ace98ef3b990c))
* **dag:** add namespaces to assignment expression ([ac03bbd](https://github.com/formulavize/formulavize/commit/ac03bbdbd8675e9c2fbd34bc5b459c5b06632154))
* **dag:** namespace args create incoming edges ([eb1b0a9](https://github.com/formulavize/formulavize/commit/eb1b0a963425222f80d7d12161dcd49d43e84b82))
* **dag:** recursively resolve variable names ([cf321d1](https://github.com/formulavize/formulavize/commit/cf321d1b68df7f76565e69f92e4aafae632ab09f))


### Bug Fixes

* **ast:** add qualified identifers for calls ([91e4ace](https://github.com/formulavize/formulavize/commit/91e4aced9feb4032374006279fdb116084e64828))
* **ast:** add qualified identifers for RhsVariable ([9aa8037](https://github.com/formulavize/formulavize/commit/9aa80376770ca1db22564e30fca7b7c3c886b1f3))
* **ast:** add qualified identifiers for StyleTag ([090227c](https://github.com/formulavize/formulavize/commit/090227c39ebc8a0243bbf501994e6c8578cbf98f))
* **cyPopperExtender:** add description poppers in subdags ([a1b3436](https://github.com/formulavize/formulavize/commit/a1b34363638582de1f606e5755810a717a22cca1))
* **dag:** clarify styleTag dump format ([384f67a](https://github.com/formulavize/formulavize/commit/384f67aeec476b4d37973f417fcfdb13cfd6d327))
* **dag:** variable styling respects local declaration ([d02fd61](https://github.com/formulavize/formulavize/commit/d02fd61600f9d895dcae01b7dfac64a64db5c45a))


### Miscellaneous Chores

* update lang-fiz to 0.2.0 ([949b519](https://github.com/formulavize/formulavize/commit/949b519678d816728712ee1d2c9e2c822d9c4d67))
