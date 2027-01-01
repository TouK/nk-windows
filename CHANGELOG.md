# [1.13.0](https://github.com/TouK/nk-windows/compare/v1.12.0...v1.13.0) (2027-01-01)


### Features

* export ScrollContainer, the scrolling element with edge shadows used by window content ([de587aa](https://github.com/TouK/nk-windows/commit/de587aab4b63d8661909a2923ba5a48da3b84bb3))
* let the shadows of ScrollContainer be restyled by class names or a shadowClassName prop ([d1154ff](https://github.com/TouK/nk-windows/commit/d1154fffaae8738863798d8283ae0ad0c1b89c90))

# [1.13.0-beta.2](https://github.com/TouK/nk-windows/compare/v1.13.0-beta.1...v1.13.0-beta.2) (2027-01-01)


### Features

* let the shadows of ScrollContainer be restyled by class names or a shadowClassName prop ([d1154ff](https://github.com/TouK/nk-windows/commit/d1154fffaae8738863798d8283ae0ad0c1b89c90))

# [1.13.0-beta.1](https://github.com/TouK/nk-windows/compare/v1.12.0...v1.13.0-beta.1) (2026-12-31)


### Features

* export ScrollContainer, the scrolling element with edge shadows used by window content ([de587aa](https://github.com/TouK/nk-windows/commit/de587aab4b63d8661909a2923ba5a48da3b84bb3))

# [1.12.0](https://github.com/TouK/nk-windows/compare/v1.11.0...v1.12.0) (2026-12-13)


### Bug Fixes

* don't crash where visualViewport is not available ([1131e47](https://github.com/TouK/nk-windows/commit/1131e4782e9acf22f52c10094a3c6441324802b1))
* don't select text and elements under the window while dragging it ([b728482](https://github.com/TouK/nk-windows/commit/b7284824dfe0e62d27bd1da892ecabeaeab94ebb))
* promote the window to its own compositing layer only while it is dragged or resized ([38acd90](https://github.com/TouK/nk-windows/commit/38acd9074fbf68964b8876518cd001f1b7eeaf8b))


### Features

* allow replacing the window surface (background, border, shadow) with a custom component ([03b5494](https://github.com/TouK/nk-windows/commit/03b5494be65116bb5e76104e404e8f3c8fb69cdc))
* export WindowSurfaceOwnProps ([3e70511](https://github.com/TouK/nk-windows/commit/3e7051161761780b8652c5c9269cec1ef5f381bf))
* make the default window surface extendable with styled and window hooks ([ee9d294](https://github.com/TouK/nk-windows/commit/ee9d294b618e3d5fa5c694529f9a1847e8376ee4))

# [1.12.0-beta.2](https://github.com/TouK/nk-windows/compare/v1.12.0-beta.1...v1.12.0-beta.2) (2026-12-13)


### Bug Fixes

* promote the window to its own compositing layer only while it is dragged or resized ([38acd90](https://github.com/TouK/nk-windows/commit/38acd9074fbf68964b8876518cd001f1b7eeaf8b))

# [1.12.0-beta.1](https://github.com/TouK/nk-windows/compare/v1.11.0...v1.12.0-beta.1) (2026-12-06)


### Bug Fixes

* don't crash where visualViewport is not available ([1131e47](https://github.com/TouK/nk-windows/commit/1131e4782e9acf22f52c10094a3c6441324802b1))
* don't select text and elements under the window while dragging it ([b728482](https://github.com/TouK/nk-windows/commit/b7284824dfe0e62d27bd1da892ecabeaeab94ebb))


### Features

* allow replacing the window surface (background, border, shadow) with a custom component ([03b5494](https://github.com/TouK/nk-windows/commit/03b5494be65116bb5e76104e404e8f3c8fb69cdc))
* export WindowSurfaceOwnProps ([3e70511](https://github.com/TouK/nk-windows/commit/3e7051161761780b8652c5c9269cec1ef5f381bf))
* make the default window surface extendable with styled and window hooks ([ee9d294](https://github.com/TouK/nk-windows/commit/ee9d294b618e3d5fa5c694529f9a1847e8376ee4))

# [1.11.0](https://github.com/TouK/nk-windows/compare/v1.10.1...v1.11.0) (2026-12-06)


### Bug Fixes

* constrain auto-sized windows within viewport margins ([f6ec175](https://github.com/TouK/nk-windows/commit/f6ec175073ddbeb82ae18400b7fea9ffc22cf56b))
* **deps:** bump lodash to 4.18.1 ([bfd157d](https://github.com/TouK/nk-windows/commit/bfd157d10f061cb3d5795567c98080dddaa086e6))
* keep positions of open windows when another window opens ([3e420b3](https://github.com/TouK/nk-windows/commit/3e420b34951a3225c56e091e198f4a06f4fd2aeb))
* remove findDOMNode dependency ([f4fedf0](https://github.com/TouK/nk-windows/commit/f4fedf055e7c7e37e4cb2f73fd159d6477042bd1))
* restore window to its position and content size after maximize ([52440f0](https://github.com/TouK/nk-windows/commit/52440f09900b9fe1408716632b7ef65230d678b3))
* show a new window on top of the others from the start of its fade-in ([ff428b6](https://github.com/TouK/nk-windows/commit/ff428b65811a0daa3d4e88d2fd6e270d9e216231))
* window resize to the top stopping before the viewport edge ([ad82ed9](https://github.com/TouK/nk-windows/commit/ad82ed96bc4794fd196bdf902d71e3a8c5d212cb))


### Features

* expand window to viewport edge on resize handle double click ([1bf186b](https://github.com/TouK/nk-windows/commit/1bf186b655a2f5b1ad001dde6c8dc1230e615df0))

# [1.11.0-beta.2](https://github.com/TouK/nk-windows/compare/v1.11.0-beta.1...v1.11.0-beta.2) (2026-11-11)


### Bug Fixes

* constrain auto-sized windows within viewport margins ([f6ec175](https://github.com/TouK/nk-windows/commit/f6ec175073ddbeb82ae18400b7fea9ffc22cf56b))

# [1.11.0-beta.1](https://github.com/TouK/nk-windows/compare/v1.10.2-beta.1...v1.11.0-beta.1) (2026-11-11)


### Bug Fixes

* **deps:** bump lodash to 4.18.1 ([bfd157d](https://github.com/TouK/nk-windows/commit/bfd157d10f061cb3d5795567c98080dddaa086e6))
* keep positions of open windows when another window opens ([3e420b3](https://github.com/TouK/nk-windows/commit/3e420b34951a3225c56e091e198f4a06f4fd2aeb))
* restore window to its position and content size after maximize ([52440f0](https://github.com/TouK/nk-windows/commit/52440f09900b9fe1408716632b7ef65230d678b3))
* show a new window on top of the others from the start of its fade-in ([ff428b6](https://github.com/TouK/nk-windows/commit/ff428b65811a0daa3d4e88d2fd6e270d9e216231))
* window resize to the top stopping before the viewport edge ([ad82ed9](https://github.com/TouK/nk-windows/commit/ad82ed96bc4794fd196bdf902d71e3a8c5d212cb))


### Features

* expand window to viewport edge on resize handle double click ([1bf186b](https://github.com/TouK/nk-windows/commit/1bf186b655a2f5b1ad001dde6c8dc1230e615df0))

## [1.10.2-beta.1](https://github.com/touk/nk-windows/compare/v1.10.1...v1.10.2-beta.1) (2026-03-07)


### Bug Fixes

* remove findDOMNode dependency ([f4fedf0](https://github.com/touk/nk-windows/commit/f4fedf055e7c7e37e4cb2f73fd159d6477042bd1))

## [1.10.1](https://github.com/touk/nk-windows/compare/v1.10.0...v1.10.1) (2025-11-08)


### Bug Fixes

* types ([84ef0a1](https://github.com/touk/nk-windows/commit/84ef0a1a7bbba3e9e1f2640d5ea34a3abe653185))

## [1.10.1-beta.1](https://github.com/touk/nk-windows/compare/v1.10.0...v1.10.1-beta.1) (2025-11-07)


### Bug Fixes

* types ([84ef0a1](https://github.com/touk/nk-windows/commit/84ef0a1a7bbba3e9e1f2640d5ea34a3abe653185))

# [1.10.0](https://github.com/touk/nk-windows/compare/v1.9.1...v1.10.0) (2025-11-03)


### Bug Fixes

* animations ([b64a8fa](https://github.com/touk/nk-windows/commit/b64a8fa74aa07f4fef89e474f8acd1a8c65b9db9))
* close only the front window using the esc key ([f189731](https://github.com/touk/nk-windows/commit/f1897317dc2bbb7355b4aea0eb0fbf96b2dfcf82))
* focus on open ([fafd19f](https://github.com/touk/nk-windows/commit/fafd19fe06ef803b0eb3ffaf06974ad71e63cdfa))
* modal descendants order ([6e439ee](https://github.com/touk/nk-windows/commit/6e439ee0e95dc272f1d97f75b5be1c61c383116b))
* revert zIndex from layout data ([60c32c0](https://github.com/touk/nk-windows/commit/60c32c02bc97313edb6fe128ea60edf28c7de621))
* types ([2ec6506](https://github.com/touk/nk-windows/commit/2ec65068ea1b637016137e3f124109cca21ca1c5))
* types ([7e7fae8](https://github.com/touk/nk-windows/commit/7e7fae87a39020364121acce5250fae5a83bc76f))
* types ([dc72f46](https://github.com/touk/nk-windows/commit/dc72f4653552c74fe072b23d3a575813f8bc0a72))


### Features

* add zIndex to layoutData ([0201332](https://github.com/touk/nk-windows/commit/02013323b586602effa256da6e0edf171522e4e9))
* expose DefaultContent ref ([e340ff3](https://github.com/touk/nk-windows/commit/e340ff3d76db337e68705aa0dc179e8421d193c8))
* global windows ignoring modal mask ([fe14384](https://github.com/touk/nk-windows/commit/fe143844806ba9a9e3d251282ce07a5b1a5ad18c))
* replace useOverflow with stable useContentScroll ([1006c27](https://github.com/touk/nk-windows/commit/1006c2792cc714becdd03e0394652f20ede496f2))

# [1.10.0-beta.8](https://github.com/touk/nk-windows/compare/v1.10.0-beta.7...v1.10.0-beta.8) (2025-11-03)


### Bug Fixes

* types ([2ec6506](https://github.com/touk/nk-windows/commit/2ec65068ea1b637016137e3f124109cca21ca1c5))

# [1.10.0-beta.7](https://github.com/touk/nk-windows/compare/v1.10.0-beta.6...v1.10.0-beta.7) (2025-11-03)


### Bug Fixes

* types ([7e7fae8](https://github.com/touk/nk-windows/commit/7e7fae87a39020364121acce5250fae5a83bc76f))

# [1.10.0-beta.6](https://github.com/touk/nk-windows/compare/v1.10.0-beta.5...v1.10.0-beta.6) (2025-11-03)


### Bug Fixes

* close only the front window using the esc key ([f189731](https://github.com/touk/nk-windows/commit/f1897317dc2bbb7355b4aea0eb0fbf96b2dfcf82))
* modal descendants order ([6e439ee](https://github.com/touk/nk-windows/commit/6e439ee0e95dc272f1d97f75b5be1c61c383116b))

# [1.10.0-beta.5](https://github.com/touk/nk-windows/compare/v1.10.0-beta.4...v1.10.0-beta.5) (2025-11-03)


### Features

* replace useOverflow with stable useContentScroll ([1006c27](https://github.com/touk/nk-windows/commit/1006c2792cc714becdd03e0394652f20ede496f2))

# [1.10.0-beta.4](https://github.com/touk/nk-windows/compare/v1.10.0-beta.3...v1.10.0-beta.4) (2025-10-24)


### Bug Fixes

* focus on open ([fafd19f](https://github.com/touk/nk-windows/commit/fafd19fe06ef803b0eb3ffaf06974ad71e63cdfa))

# [1.10.0-beta.3](https://github.com/touk/nk-windows/compare/v1.10.0-beta.2...v1.10.0-beta.3) (2025-10-24)


### Bug Fixes

* types ([dc72f46](https://github.com/touk/nk-windows/commit/dc72f4653552c74fe072b23d3a575813f8bc0a72))

# [1.10.0-beta.2](https://github.com/touk/nk-windows/compare/v1.10.0-beta.1...v1.10.0-beta.2) (2025-10-23)


### Bug Fixes

* animations ([b64a8fa](https://github.com/touk/nk-windows/commit/b64a8fa74aa07f4fef89e474f8acd1a8c65b9db9))
* revert zIndex from layout data ([60c32c0](https://github.com/touk/nk-windows/commit/60c32c02bc97313edb6fe128ea60edf28c7de621))


### Features

* expose DefaultContent ref ([e340ff3](https://github.com/touk/nk-windows/commit/e340ff3d76db337e68705aa0dc179e8421d193c8))
* global windows ignoring modal mask ([fe14384](https://github.com/touk/nk-windows/commit/fe143844806ba9a9e3d251282ce07a5b1a5ad18c))

# [1.10.0-beta.1](https://github.com/touk/nk-windows/compare/v1.9.1...v1.10.0-beta.1) (2025-04-03)


### Features

* add zIndex to layoutData ([0201332](https://github.com/touk/nk-windows/commit/02013323b586602effa256da6e0edf171522e4e9))

## [1.9.1](https://github.com/touk/nk-windows/compare/v1.9.0...v1.9.1) (2024-12-06)


### Bug Fixes

* issue with manually change window size ([9af367b](https://github.com/touk/nk-windows/commit/9af367b8a92fdfb47b7b267f26f57fb724e21f36))
* Maximum update depth exceeded error ([e15935a](https://github.com/touk/nk-windows/commit/e15935acb84771237fee072b58109153741ae61c))
* revert change animation library ([13736c3](https://github.com/touk/nk-windows/commit/13736c3594bbfc340d0687b66a2fe0e58dbf4dc1))
* window position ([23a895b](https://github.com/touk/nk-windows/commit/23a895b07a5f37d897f5b796463b5bc2bd0afcf1))

## [1.9.1-beta.4](https://github.com/touk/nk-windows/compare/v1.9.1-beta.3...v1.9.1-beta.4) (2024-12-05)


### Bug Fixes

* window position ([23a895b](https://github.com/touk/nk-windows/commit/23a895b07a5f37d897f5b796463b5bc2bd0afcf1))

## [1.9.1-beta.3](https://github.com/touk/nk-windows/compare/v1.9.1-beta.2...v1.9.1-beta.3) (2024-11-27)


### Bug Fixes

* Maximum update depth exceeded error ([e15935a](https://github.com/touk/nk-windows/commit/e15935acb84771237fee072b58109153741ae61c))

## [1.9.1-beta.2](https://github.com/touk/nk-windows/compare/v1.9.1-beta.1...v1.9.1-beta.2) (2024-11-27)


### Bug Fixes

* revert change animation library ([13736c3](https://github.com/touk/nk-windows/commit/13736c3594bbfc340d0687b66a2fe0e58dbf4dc1))

## [1.9.1-beta.1](https://github.com/touk/nk-windows/compare/v1.9.0...v1.9.1-beta.1) (2024-11-25)


### Bug Fixes

* issue with manually change window size ([9af367b](https://github.com/touk/nk-windows/commit/9af367b8a92fdfb47b7b267f26f57fb724e21f36))

# [1.9.0](https://github.com/touk/nk-windows/compare/v1.8.0...v1.9.0) (2024-09-16)


### Bug Fixes

* Add nodeRef and fix Warning: findDOMNode is deprecated and will be removed for react-transition-group ([6683e24](https://github.com/touk/nk-windows/commit/6683e24558307003cf839eb48c58662773848b4e))
* clicking outside when modal mode is disabled ([7ed67fb](https://github.com/touk/nk-windows/commit/7ed67fb7d20a653a3d2b725567829e8557049360))
* position of a window after full-screen zoom via title double click and zoom out via header icon ([1d4b2e1](https://github.com/touk/nk-windows/commit/1d4b2e1c1b19e12a23ced0bb22703e055de923ad))
* position when a window is full height ([b822c7b](https://github.com/touk/nk-windows/commit/b822c7b832210b02d0631c11ec774368a932ca3e))
* safari pinch-to-zoom crash ([1ebc843](https://github.com/touk/nk-windows/commit/1ebc843ad318166d2558672de67c223818408901))
* support keyboard in header buttons ([66755de](https://github.com/touk/nk-windows/commit/66755de530939e7b7820b14adcc841dc2337ec42))
* type definitions ([e30bbc9](https://github.com/touk/nk-windows/commit/e30bbc92122706996bbfe0dbb0a21f3ab7f96e47))
* window lazy loading animation ([5a14fcf](https://github.com/touk/nk-windows/commit/5a14fcf478d55f9cbbb2c8e2d974dbad0c57aceb))
* window move issue ([2f3bde5](https://github.com/touk/nk-windows/commit/2f3bde55a27ceca59bd8e0b031a3a9375cea2c6b))


### Features

* moved window size props to layoutData ([d2e94c7](https://github.com/touk/nk-windows/commit/d2e94c7f4931b4ffa5ba5c49a7124805552d6088))
* react 18 support ([d4ad55d](https://github.com/touk/nk-windows/commit/d4ad55d918ed73e039ae28edeb670b50860af691))
* set initial position with layoutData ([c59adf7](https://github.com/touk/nk-windows/commit/c59adf7fa5631e85730a4f8e3d92873e4eba3573))

# [1.9.0-beta.9](https://github.com/touk/nk-windows/compare/v1.9.0-beta.8...v1.9.0-beta.9) (2024-09-03)


### Bug Fixes

* safari pinch-to-zoom crash ([1ebc843](https://github.com/touk/nk-windows/commit/1ebc843ad318166d2558672de67c223818408901))

# [1.9.0-beta.8](https://github.com/touk/nk-windows/compare/v1.9.0-beta.7...v1.9.0-beta.8) (2024-08-14)


### Bug Fixes

* type definitions ([e30bbc9](https://github.com/touk/nk-windows/commit/e30bbc92122706996bbfe0dbb0a21f3ab7f96e47))

# [1.9.0-beta.7](https://github.com/touk/nk-windows/compare/v1.9.0-beta.6...v1.9.0-beta.7) (2024-08-14)


### Bug Fixes

* support keyboard in header buttons ([66755de](https://github.com/touk/nk-windows/commit/66755de530939e7b7820b14adcc841dc2337ec42))

# [1.9.0-beta.6](https://github.com/touk/nk-windows/compare/v1.9.0-beta.5...v1.9.0-beta.6) (2024-08-13)


### Features

* moved window size props to layoutData ([d2e94c7](https://github.com/touk/nk-windows/commit/d2e94c7f4931b4ffa5ba5c49a7124805552d6088))
* set initial position with layoutData ([c59adf7](https://github.com/touk/nk-windows/commit/c59adf7fa5631e85730a4f8e3d92873e4eba3573))

# [1.9.0-beta.5](https://github.com/touk/nk-windows/compare/v1.9.0-beta.4...v1.9.0-beta.5) (2024-08-12)


### Bug Fixes

* clicking outside when modal mode is disabled ([7ed67fb](https://github.com/touk/nk-windows/commit/7ed67fb7d20a653a3d2b725567829e8557049360))

# [1.9.0-beta.4](https://github.com/touk/nk-windows/compare/v1.9.0-beta.3...v1.9.0-beta.4) (2024-07-25)


### Bug Fixes

* window lazy loading animation ([5a14fcf](https://github.com/touk/nk-windows/commit/5a14fcf478d55f9cbbb2c8e2d974dbad0c57aceb))

# [1.9.0-beta.3](https://github.com/touk/nk-windows/compare/v1.9.0-beta.2...v1.9.0-beta.3) (2024-07-23)


### Bug Fixes

* window move issue ([2f3bde5](https://github.com/touk/nk-windows/commit/2f3bde55a27ceca59bd8e0b031a3a9375cea2c6b))

# [1.9.0-beta.2](https://github.com/touk/nk-windows/compare/v1.9.0-beta.1...v1.9.0-beta.2) (2024-07-19)


### Bug Fixes

* Add nodeRef and fix Warning: findDOMNode is deprecated and will be removed for react-transition-group ([6683e24](https://github.com/touk/nk-windows/commit/6683e24558307003cf839eb48c58662773848b4e))
* position when a window is full height ([b822c7b](https://github.com/touk/nk-windows/commit/b822c7b832210b02d0631c11ec774368a932ca3e))

# [1.9.0-beta.1](https://github.com/touk/nk-windows/compare/v1.8.0...v1.9.0-beta.1) (2024-06-17)


### Bug Fixes

* position of a window after full-screen zoom via title double click and zoom out via header icon ([1d4b2e1](https://github.com/touk/nk-windows/commit/1d4b2e1c1b19e12a23ced0bb22703e055de923ad))


### Features

* react 18 support ([d4ad55d](https://github.com/touk/nk-windows/commit/d4ad55d918ed73e039ae28edeb670b50860af691))

# [1.8.0](https://github.com/touk/nk-windows/compare/v1.7.1...v1.8.0) (2024-05-15)


### Bug Fixes

* filter anchors from DragHandle ([8fd02da](https://github.com/touk/nk-windows/commit/8fd02da5afa162094018d35abac359855eb0f8ae))
* touch inside DragHandle ([b3da832](https://github.com/touk/nk-windows/commit/b3da8329974171f09aef5e3dbeec8eec6bff842d))


### Features

* expose DefaultComponents for styled (with className prop) ([0b84de6](https://github.com/touk/nk-windows/commit/0b84de691a0cf1d38d24d8f6dec29c4f14b7d16e))

# [1.8.0-beta.4](https://github.com/touk/nk-windows/compare/v1.8.0-beta.3...v1.8.0-beta.4) (2024-05-15)

# [1.8.0-beta.3](https://github.com/touk/nk-windows/compare/v1.8.0-beta.2...v1.8.0-beta.3) (2024-05-14)

# [1.8.0-beta.2](https://github.com/touk/nk-windows/compare/v1.8.0-beta.1...v1.8.0-beta.2) (2024-05-14)

# [1.8.0-beta.1](https://github.com/touk/nk-windows/compare/v1.7.2-beta.1...v1.8.0-beta.1) (2024-04-24)


### Bug Fixes

* touch inside DragHandle ([b3da832](https://github.com/touk/nk-windows/commit/b3da8329974171f09aef5e3dbeec8eec6bff842d))


### Features

* expose DefaultComponents for styled (with className prop) ([0b84de6](https://github.com/touk/nk-windows/commit/0b84de691a0cf1d38d24d8f6dec29c4f14b7d16e))

## [1.7.2-beta.1](https://github.com/touk/nk-windows/compare/v1.7.1...v1.7.2-beta.1) (2024-04-23)


### Bug Fixes

* filter anchors from DragHandle ([8fd02da](https://github.com/touk/nk-windows/commit/8fd02da5afa162094018d35abac359855eb0f8ae))

## [1.7.1](https://github.com/touk/nk-windows/compare/v1.7.0...v1.7.1) (2023-12-28)


### Bug Fixes

* replace window data ([0ee38b4](https://github.com/touk/nk-windows/commit/0ee38b4b361a615cd8e2214edf32ad1c8631ddeb))

## [1.7.1-beta.1](https://github.com/touk/nk-windows/compare/v1.7.0...v1.7.1-beta.1) (2023-12-28)


### Bug Fixes

* replace window data ([0ee38b4](https://github.com/touk/nk-windows/commit/0ee38b4b361a615cd8e2214edf32ad1c8631ddeb))

## [1.7.1-beta.1](https://github.com/touk/nk-windows/compare/v1.7.0...v1.7.1-beta.1) (2023-12-28)


### Bug Fixes

* replace window data ([468cc69](https://github.com/touk/nk-windows/commit/468cc69e8de5d54401c17e661b4db90846373cb4))

# [1.7.0](https://github.com/touk/nk-windows/compare/v1.6.1...v1.7.0) (2023-10-20)


### Bug Fixes

* events in header buttons ([fbb3287](https://github.com/touk/nk-windows/commit/fbb3287c34cb32d548fccb90c584e0a7ef202442))
* focus after window size adjust on ios ([84d4c4a](https://github.com/touk/nk-windows/commit/84d4c4aea991794ca84fa4b82db480199375f382))
* input on test snapshots ([d7ada5a](https://github.com/touk/nk-windows/commit/d7ada5a57626f699ea4955bc1818688c9cd298bc))
* max window height ([58d65ec](https://github.com/touk/nk-windows/commit/58d65ec53a3bd6d56b0caeec2f406b55ba5e0b6e))


### Features

* adjust window size and position to onscreen keyboard on touch devices ([cffdcc2](https://github.com/touk/nk-windows/commit/cffdcc2aaaac87ec6da5c6fd15a618dcb2fc872f))

# [1.7.0-beta.5](https://github.com/touk/nk-windows/compare/v1.7.0-beta.4...v1.7.0-beta.5) (2023-10-19)

# [1.7.0-beta.4](https://github.com/touk/nk-windows/compare/v1.7.0-beta.3...v1.7.0-beta.4) (2023-10-19)

# [1.7.0-beta.3](https://github.com/touk/nk-windows/compare/v1.7.0-beta.2...v1.7.0-beta.3) (2023-10-17)

# [1.7.0-beta.2](https://github.com/touk/nk-windows/compare/v1.7.0-beta.1...v1.7.0-beta.2) (2023-10-17)


### Bug Fixes

* max window height ([58d65ec](https://github.com/touk/nk-windows/commit/58d65ec53a3bd6d56b0caeec2f406b55ba5e0b6e))

# [1.7.0-beta.1](https://github.com/touk/nk-windows/compare/v1.6.2-beta.2...v1.7.0-beta.1) (2023-09-15)


### Bug Fixes

* focus after window size adjust on ios ([84d4c4a](https://github.com/touk/nk-windows/commit/84d4c4aea991794ca84fa4b82db480199375f382))
* input on test snapshots ([d7ada5a](https://github.com/touk/nk-windows/commit/d7ada5a57626f699ea4955bc1818688c9cd298bc))


### Features

* adjust window size and position to onscreen keyboard on touch devices ([cffdcc2](https://github.com/touk/nk-windows/commit/cffdcc2aaaac87ec6da5c6fd15a618dcb2fc872f))

## [1.6.2-beta.2](https://github.com/touk/nk-windows/compare/v1.6.2-beta.1...v1.6.2-beta.2) (2023-09-14)

## [1.6.2-beta.1](https://github.com/touk/nk-windows/compare/v1.6.1...v1.6.2-beta.1) (2023-09-14)


### Bug Fixes

* events in header buttons ([fbb3287](https://github.com/touk/nk-windows/commit/fbb3287c34cb32d548fccb90c584e0a7ef202442))

## [1.6.1-beta.4](https://github.com/touk/nk-windows/compare/v1.6.1-beta.3...v1.6.1-beta.4) (2023-09-14)


### Bug Fixes

* events in header buttons ([fbb3287](https://github.com/touk/nk-windows/commit/fbb3287c34cb32d548fccb90c584e0a7ef202442))

## [1.6.1-beta.3](https://github.com/touk/nk-windows/compare/v1.6.1-beta.2...v1.6.1-beta.3) (2023-09-14)

## [1.6.1-beta.2](https://github.com/touk/nk-windows/compare/v1.6.1-beta.1...v1.6.1-beta.2) (2023-07-14)

### Bug Fixes

* delayed window centering ([2045b19](https://github.com/touk/nk-windows/commit/2045b19264d35b568fc588ccb7cf520649e6cec3))

## [1.6.1-beta.1](https://github.com/touk/nk-windows/compare/v1.6.0...v1.6.1-beta.1) (2023-01-18)


### Bug Fixes

* delayed window centering ([2045b19](https://github.com/touk/nk-windows/commit/2045b19264d35b568fc588ccb7cf520649e6cec3))

# [1.6.0](https://github.com/touk/nk-windows/compare/v1.5.0...v1.6.0) (2022-12-23)


### Bug Fixes

* externals ([9d4e54b](https://github.com/touk/nk-windows/commit/9d4e54bf849b588b75098873c55d4f7ea16f4f89))
* initial position on subtree changes ([173ada3](https://github.com/touk/nk-windows/commit/173ada3d0d196bfe64cb0362071d41399bfaff4e))
* initial position on subtree changes ([96a96a5](https://github.com/touk/nk-windows/commit/96a96a5098cf6823c2fd167c4f9e539c49b84c03))


### Features

* ability to set the initial/minimal size of the window ([62e36d9](https://github.com/touk/nk-windows/commit/62e36d90d3338819e30881ca46cc88e4613a0593))
* expose WindowContext ([11b5271](https://github.com/touk/nk-windows/commit/11b5271d55f7ef3db312eca9a9a6fe77f9c34e31))
* move zIndex to theme ([a0c2b77](https://github.com/touk/nk-windows/commit/a0c2b772c766047249d077ac3d208e9c1e347c18))


### Reverts

* Revert "dev > master (#472)" (#473) ([f14350f](https://github.com/touk/nk-windows/commit/f14350f374230cb5c80778f34054f2f184bcd422)), closes [#472](https://github.com/touk/nk-windows/issues/472) [#473](https://github.com/touk/nk-windows/issues/473)

# [1.6.0-beta.14](https://github.com/touk/nk-windows/compare/v1.6.0-beta.13...v1.6.0-beta.14) (2022-12-23)


### Reverts

* Revert "dev > master (#472)" (#473) ([f14350f](https://github.com/touk/nk-windows/commit/f14350f374230cb5c80778f34054f2f184bcd422)), closes [#472](https://github.com/touk/nk-windows/issues/472) [#473](https://github.com/touk/nk-windows/issues/473)

# [1.6.0-beta.13](https://github.com/touk/nk-windows/compare/v1.6.0-beta.12...v1.6.0-beta.13) (2022-12-23)

# [1.6.0-beta.12](https://github.com/touk/nk-windows/compare/v1.6.0-beta.11...v1.6.0-beta.12) (2022-12-23)

# [1.6.0-beta.11](https://github.com/touk/nk-windows/compare/v1.6.0-beta.10...v1.6.0-beta.11) (2022-12-22)


### Bug Fixes

* externals ([9d4e54b](https://github.com/touk/nk-windows/commit/9d4e54bf849b588b75098873c55d4f7ea16f4f89))

# [1.6.0-beta.10](https://github.com/touk/nk-windows/compare/v1.6.0-beta.9...v1.6.0-beta.10) (2022-12-22)


### Features

* ability to set the initial/minimal size of the window ([62e36d9](https://github.com/touk/nk-windows/commit/62e36d90d3338819e30881ca46cc88e4613a0593))

# [1.6.0-beta.9](https://github.com/touk/nk-windows/compare/v1.6.0-beta.8...v1.6.0-beta.9) (2022-12-22)

# [1.6.0-beta.8](https://github.com/touk/nk-windows/compare/v1.6.0-beta.7...v1.6.0-beta.8) (2022-12-22)

# [1.6.0-beta.7](https://github.com/touk/nk-windows/compare/v1.6.0-beta.6...v1.6.0-beta.7) (2022-12-22)

# [1.6.0-beta.6](https://github.com/touk/nk-windows/compare/v1.6.0-beta.5...v1.6.0-beta.6) (2022-12-21)

# [1.6.0-beta.5](https://github.com/touk/nk-windows/compare/v1.6.0-beta.4...v1.6.0-beta.5) (2022-12-21)

# [1.6.0-beta.4](https://github.com/touk/nk-windows/compare/v1.6.0-beta.3...v1.6.0-beta.4) (2022-09-12)


### Features

* expose WindowContext ([11b5271](https://github.com/touk/nk-windows/commit/11b5271d55f7ef3db312eca9a9a6fe77f9c34e31))

# [1.6.0-beta.3](https://github.com/touk/nk-windows/compare/v1.6.0-beta.2...v1.6.0-beta.3) (2022-09-12)


### Bug Fixes

* initial position on subtree changes ([173ada3](https://github.com/touk/nk-windows/commit/173ada3d0d196bfe64cb0362071d41399bfaff4e))

# [1.6.0-beta.2](https://github.com/touk/nk-windows/compare/v1.6.0-beta.1...v1.6.0-beta.2) (2022-09-12)


### Bug Fixes

* initial position on subtree changes ([96a96a5](https://github.com/touk/nk-windows/commit/96a96a5098cf6823c2fd167c4f9e539c49b84c03))

# [1.6.0-beta.1](https://github.com/touk/nk-windows/compare/v1.5.0...v1.6.0-beta.1) (2022-09-07)


### Features

* move zIndex to theme ([a0c2b77](https://github.com/touk/nk-windows/commit/a0c2b772c766047249d077ac3d208e9c1e347c18))

# [1.5.0](https://github.com/touk/nk-windows/compare/v1.4.1...v1.5.0) (2022-05-31)


### Bug Fixes

* emotion theme ([6eaa173](https://github.com/touk/nk-windows/commit/6eaa1733cd744b8a19e7bf7937a9b77ee66a98ba))
* setState loop on viewport resize ([455c8cf](https://github.com/touk/nk-windows/commit/455c8cf40e8755999a6ba3d26d9744c9b50f4098))
* snap mask tweaks ([5ffd348](https://github.com/touk/nk-windows/commit/5ffd34842c8b0ae919e8a10ee929c2728023e588))


### Features

* return promise from close ([28205c2](https://github.com/touk/nk-windows/commit/28205c271a192fd5549fd2be084771998a5541cd))

# [1.5.0-beta.6](https://github.com/touk/nk-windows/compare/v1.5.0-beta.5...v1.5.0-beta.6) (2022-05-31)

# [1.5.0-beta.5](https://github.com/touk/nk-windows/compare/v1.5.0-beta.4...v1.5.0-beta.5) (2022-05-31)


### Bug Fixes

* emotion theme ([6eaa173](https://github.com/touk/nk-windows/commit/6eaa1733cd744b8a19e7bf7937a9b77ee66a98ba))

# [1.5.0-beta.4](https://github.com/touk/nk-windows/compare/v1.5.0-beta.3...v1.5.0-beta.4) (2022-05-30)

# [1.5.0-beta.3](https://github.com/touk/nk-windows/compare/v1.5.0-beta.2...v1.5.0-beta.3) (2022-05-30)

# [1.5.0-beta.2](https://github.com/touk/nk-windows/compare/v1.5.0-beta.1...v1.5.0-beta.2) (2022-05-30)

# [1.5.0-beta.1](https://github.com/touk/nk-windows/compare/v1.4.1...v1.5.0-beta.1) (2022-05-30)


### Bug Fixes

* setState loop on viewport resize ([455c8cf](https://github.com/touk/nk-windows/commit/455c8cf40e8755999a6ba3d26d9744c9b50f4098))
* snap mask tweaks ([5ffd348](https://github.com/touk/nk-windows/commit/5ffd34842c8b0ae919e8a10ee929c2728023e588))


### Features

* return promise from close ([28205c2](https://github.com/touk/nk-windows/commit/28205c271a192fd5549fd2be084771998a5541cd))

## [1.4.1](https://github.com/touk/nk-windows/compare/v1.4.0...v1.4.1) (2022-05-11)


### Bug Fixes

* focus outline on window without tabindexed element ([048359e](https://github.com/touk/nk-windows/commit/048359ed369f69907dedf519833eb11c9739a46b))

## [1.4.1-beta.1](https://github.com/touk/nk-windows/compare/v1.4.0...v1.4.1-beta.1) (2022-05-11)


### Bug Fixes

* focus outline on window without tabindexed element ([048359e](https://github.com/touk/nk-windows/commit/048359ed369f69907dedf519833eb11c9739a46b))

# [1.4.0](https://github.com/touk/nk-windows/compare/v1.3.1...v1.4.0) (2022-05-11)


### Bug Fixes

* minor bugs ([6f2333f](https://github.com/touk/nk-windows/commit/6f2333f4c712e78f2b1a5d8d22d5fd0da90fac03))
* minor bugs ([0b632b4](https://github.com/touk/nk-windows/commit/0b632b48516ba5cd69879135692847ee0dd3c4e4))
* types & demo content ([d8fe131](https://github.com/touk/nk-windows/commit/d8fe131ce88c3310030bf31413f0e29c479f393f))


### Features

* added snap to edge functionality ([e36e844](https://github.com/touk/nk-windows/commit/e36e84407cc6d5e3f86f3f255d33dd47249ec90f))
* support for lazy loaded window contents ([c785997](https://github.com/touk/nk-windows/commit/c7859978eca55c0ad914f2b43d08a919176db5ed))

# [1.4.0-beta.2](https://github.com/touk/nk-windows/compare/v1.4.0-beta.1...v1.4.0-beta.2) (2022-05-11)


### Bug Fixes

* minor bugs ([6f2333f](https://github.com/touk/nk-windows/commit/6f2333f4c712e78f2b1a5d8d22d5fd0da90fac03))
* minor bugs ([0b632b4](https://github.com/touk/nk-windows/commit/0b632b48516ba5cd69879135692847ee0dd3c4e4))


### Features

* added snap to edge functionality ([e36e844](https://github.com/touk/nk-windows/commit/e36e84407cc6d5e3f86f3f255d33dd47249ec90f))

# [1.4.0-beta.1](https://github.com/touk/nk-windows/compare/v1.3.1...v1.4.0-beta.1) (2022-05-10)


### Bug Fixes

* types & demo content ([d8fe131](https://github.com/touk/nk-windows/commit/d8fe131ce88c3310030bf31413f0e29c479f393f))


### Features

* support for lazy loaded window contents ([c785997](https://github.com/touk/nk-windows/commit/c7859978eca55c0ad914f2b43d08a919176db5ed))

## [1.3.1](https://github.com/touk/nk-windows/compare/v1.3.0...v1.3.1) (2022-03-22)


### Bug Fixes

* **theme:** correct default theme ([83f083b](https://github.com/touk/nk-windows/commit/83f083b6b7d009c8ae5db232f618515116fc777f))
* **types:** make theme optional ([c558b99](https://github.com/touk/nk-windows/commit/c558b99f607bd35abaf4bc81bfbf7ccf6dfc862b))

## [1.3.1-beta.3](https://github.com/touk/nk-windows/compare/v1.3.1-beta.2...v1.3.1-beta.3) (2022-03-22)

## [1.3.1-beta.2](https://github.com/touk/nk-windows/compare/v1.3.1-beta.1...v1.3.1-beta.2) (2022-03-09)


### Bug Fixes

* **theme:** correct default theme ([83f083b](https://github.com/touk/nk-windows/commit/83f083b6b7d009c8ae5db232f618515116fc777f))

## [1.3.1-beta.1](https://github.com/touk/nk-windows/compare/v1.3.0...v1.3.1-beta.1) (2022-03-08)


### Bug Fixes

* **types:** make theme optional ([c558b99](https://github.com/touk/nk-windows/commit/c558b99f607bd35abaf4bc81bfbf7ccf6dfc862b))

# [1.3.0](https://github.com/touk/nk-windows/compare/v1.2.6...v1.3.0) (2022-01-25)


### Bug Fixes

* pass div props to root container ([fd5d663](https://github.com/touk/nk-windows/commit/fd5d663c7c306354c8ac2ae2d1a2cf5ed46e985b))
* pass div props to root container ([f0f34aa](https://github.com/touk/nk-windows/commit/f0f34aaa672cbf02cc7855d5d77604cba0d49209))


### Features

* better overflow support ([e301d83](https://github.com/touk/nk-windows/commit/e301d838c11b2091a57c0f5a73d3ae97121e2cbd))
* better overflow support ([b0536c6](https://github.com/touk/nk-windows/commit/b0536c647354500a69b30ede0e8707d08cdf8992))


### Reverts

* Revert "perf: trigger build only" ([766f945](https://github.com/touk/nk-windows/commit/766f9450c8a279695f6fd9ad21368ca1537ff588))

# [1.3.0-beta.13](https://github.com/touk/nk-windows/compare/v1.3.0-beta.12...v1.3.0-beta.13) (2022-01-25)

# [1.3.0-beta.12](https://github.com/touk/nk-windows/compare/v1.3.0-beta.11...v1.3.0-beta.12) (2022-01-25)

# [1.3.0-beta.11](https://github.com/touk/nk-windows/compare/v1.3.0-beta.10...v1.3.0-beta.11) (2022-01-25)

# [1.3.0-beta.10](https://github.com/touk/nk-windows/compare/v1.3.0-beta.9...v1.3.0-beta.10) (2022-01-25)

# [1.3.0-beta.9](https://github.com/touk/nk-windows/compare/v1.3.0-beta.8...v1.3.0-beta.9) (2022-01-25)

# [1.3.0-beta.8](https://github.com/touk/nk-windows/compare/v1.3.0-beta.7...v1.3.0-beta.8) (2022-01-25)


### Reverts

* Revert "chore(deps): bulk update" ([ad71e31](https://github.com/touk/nk-windows/commit/ad71e31fe63eccee38016d46beb68c8028b5923a))

# [1.3.0-beta.7](https://github.com/touk/nk-windows/compare/v1.3.0-beta.6...v1.3.0-beta.7) (2022-01-24)

# [1.3.0-beta.6](https://github.com/touk/nk-windows/compare/v1.3.0-beta.5...v1.3.0-beta.6) (2022-01-24)

# [1.3.0-beta.5](https://github.com/touk/nk-windows/compare/v1.3.0-beta.4...v1.3.0-beta.5) (2022-01-24)

# [1.3.0-beta.4](https://github.com/touk/nk-windows/compare/v1.3.0-beta.3...v1.3.0-beta.4) (2022-01-24)

# [1.3.0-beta.3](https://github.com/touk/nk-windows/compare/v1.3.0-beta.2...v1.3.0-beta.3) (2022-01-24)

# [1.3.0-beta.2](https://github.com/touk/nk-windows/compare/v1.3.0-beta.1...v1.3.0-beta.2) (2022-01-24)

# [1.3.0-beta.1](https://github.com/touk/nk-windows/compare/v1.2.6...v1.3.0-beta.1) (2022-01-24)


### Bug Fixes

* pass div props to root container ([fd5d663](https://github.com/touk/nk-windows/commit/fd5d663c7c306354c8ac2ae2d1a2cf5ed46e985b))
* pass div props to root container ([f0f34aa](https://github.com/touk/nk-windows/commit/f0f34aaa672cbf02cc7855d5d77604cba0d49209))


### Features

* better overflow support ([e301d83](https://github.com/touk/nk-windows/commit/e301d838c11b2091a57c0f5a73d3ae97121e2cbd))
* better overflow support ([b0536c6](https://github.com/touk/nk-windows/commit/b0536c647354500a69b30ede0e8707d08cdf8992))

## [1.2.6](https://github.com/touk/nk-windows/compare/v1.2.5...v1.2.6) (2021-10-06)


### Bug Fixes

* dependencies ([076e1e8](https://github.com/touk/nk-windows/commit/076e1e823788140583fa3f4c0cdd141f4e640ce1))
* dependencies ([320e835](https://github.com/touk/nk-windows/commit/320e8353a7c6d1582875029b2916ea7eea4c22b7))

## [1.2.6-beta.1](https://github.com/touk/nk-windows/compare/v1.2.5...v1.2.6-beta.1) (2021-10-06)


### Bug Fixes

* dependencies ([076e1e8](https://github.com/touk/nk-windows/commit/076e1e823788140583fa3f4c0cdd141f4e640ce1))
* dependencies ([320e835](https://github.com/touk/nk-windows/commit/320e8353a7c6d1582875029b2916ea7eea4c22b7))

## [1.2.4](https://github.com/touk/nk-windows/compare/v1.2.3...v1.2.4) (2021-10-05)


### Bug Fixes

* prevent font blur ([5a90f4b](https://github.com/touk/nk-windows/commit/5a90f4bef865aa5b5b17486528e4043e48fbe225))

## [1.2.4-beta.1](https://github.com/touk/nk-windows/compare/v1.2.3...v1.2.4-beta.1) (2021-10-05)


### Bug Fixes

* prevent font blur ([5a90f4b](https://github.com/touk/nk-windows/commit/5a90f4bef865aa5b5b17486528e4043e48fbe225))

## [1.2.3](https://github.com/touk/nk-windows/compare/v1.2.2...v1.2.3) (2021-09-29)

## [1.2.3-beta.1](https://github.com/touk/nk-windows/compare/v1.2.2...v1.2.3-beta.1) (2021-09-29)

## [1.2.2](https://github.com/touk/nk-windows/compare/v1.2.1...v1.2.2) (2021-09-09)


### Bug Fixes

* expose backgroundOpacity, backdropFilter and windowMargin for customization ([f55fa87](https://github.com/touk/nk-windows/commit/f55fa8710493ab74171c6b2cd73445f4598543b7))

## [1.2.2-beta.1](https://github.com/touk/nk-windows/compare/v1.2.1...v1.2.2-beta.1) (2021-09-09)


### Bug Fixes

* expose backgroundOpacity, backdropFilter and windowMargin for customization ([f55fa87](https://github.com/touk/nk-windows/commit/f55fa8710493ab74171c6b2cd73445f4598543b7))

## [1.2.1](https://github.com/touk/nk-windows/compare/v1.2.0...v1.2.1) (2021-09-08)


### Bug Fixes

* better window positioning ([7b94f19](https://github.com/touk/nk-windows/commit/7b94f198cf7a2261e56ff6cc1a55e7418386f0b4))

## [1.2.1-beta.1](https://github.com/touk/nk-windows/compare/v1.2.0...v1.2.1-beta.1) (2021-09-08)


### Bug Fixes

* better window positioning ([7b94f19](https://github.com/touk/nk-windows/commit/7b94f198cf7a2261e56ff6cc1a55e7418386f0b4))

# [1.2.0](https://github.com/touk/nk-windows/compare/v1.1.0...v1.2.0) (2021-09-03)


### Bug Fixes

* placeholder for empty title ([563ca60](https://github.com/touk/nk-windows/commit/563ca6045f3b427a593cfcf6c74ceee078c17f88))


### Features

* blur after zoom click (prevent focused style) ([55cd790](https://github.com/touk/nk-windows/commit/55cd7906a69e947325bdf4acfbb2dddac2dc25a4))
* expose base HeaderButton for customization ([2322c87](https://github.com/touk/nk-windows/commit/2322c87904ad7edfcb9691864159f61efb3c3735))
* forward HeaderButton ref ([adcdd1e](https://github.com/touk/nk-windows/commit/adcdd1e909f1948de60b9295b39277663986514e))
* new header button icons ([a2c2e84](https://github.com/touk/nk-windows/commit/a2c2e8482694251252b17a2727a1c97d441fba72))

# [1.2.0-beta.3](https://github.com/touk/nk-windows/compare/v1.2.0-beta.2...v1.2.0-beta.3) (2021-09-03)


### Bug Fixes

* placeholder for empty title ([563ca60](https://github.com/touk/nk-windows/commit/563ca6045f3b427a593cfcf6c74ceee078c17f88))

# [1.2.0-beta.2](https://github.com/touk/nk-windows/compare/v1.2.0-beta.1...v1.2.0-beta.2) (2021-09-02)


### Features

* blur after zoom click (prevent focused style) ([55cd790](https://github.com/touk/nk-windows/commit/55cd7906a69e947325bdf4acfbb2dddac2dc25a4))
* forward HeaderButton ref ([adcdd1e](https://github.com/touk/nk-windows/commit/adcdd1e909f1948de60b9295b39277663986514e))
* new header button icons ([a2c2e84](https://github.com/touk/nk-windows/commit/a2c2e8482694251252b17a2727a1c97d441fba72))

# [1.2.0-beta.1](https://github.com/touk/nk-windows/compare/v1.1.0...v1.2.0-beta.1) (2021-09-02)


### Features

* expose base HeaderButton for customization ([2322c87](https://github.com/touk/nk-windows/commit/2322c87904ad7edfcb9691864159f61efb3c3735))

# [1.1.0](https://github.com/touk/nk-windows/compare/v1.0.0...v1.1.0) (2021-09-02)


### Bug Fixes

* header button size ([7a60cc1](https://github.com/touk/nk-windows/commit/7a60cc14ee03bf963ceebb6d9956903af15258f6))
* header buttons names instead of classnames ([c4d2a02](https://github.com/touk/nk-windows/commit/c4d2a02df304070d6e31f4b1cb230635b9cb1742))
* individual button classname ([c277006](https://github.com/touk/nk-windows/commit/c2770066ad33c2a7c7ac267650386aedcf3e42cb))
* removed broken urlParam ([aa34eb8](https://github.com/touk/nk-windows/commit/aa34eb8853b669211693537e2437a2ca76a2a411))
* safe (from global styles) classname ([410ff32](https://github.com/touk/nk-windows/commit/410ff325ea834db379522d8af40ea1ec653b8506))


### Features

* better default footer button support for promise fail ([6ca213e](https://github.com/touk/nk-windows/commit/6ca213e0ee17caa4856ebd8ed02a3ae173006d6e))
* expose header buttons styles setter ([84b7dc9](https://github.com/touk/nk-windows/commit/84b7dc904aa9dd942366961dfbc8781ec14a5585))
* prevent bigger than screen windows ([4c1c307](https://github.com/touk/nk-windows/commit/4c1c3073e031028fb8b426c5eaf2b4f73d08c17e))

# [1.1.0-beta.6](https://github.com/touk/nk-windows/compare/v1.1.0-beta.5...v1.1.0-beta.6) (2021-08-31)


### Bug Fixes

* individual button classname ([c277006](https://github.com/touk/nk-windows/commit/c2770066ad33c2a7c7ac267650386aedcf3e42cb))

# [1.1.0-beta.5](https://github.com/touk/nk-windows/compare/v1.1.0-beta.4...v1.1.0-beta.5) (2021-08-31)


### Bug Fixes

* safe (from global styles) classname ([410ff32](https://github.com/touk/nk-windows/commit/410ff325ea834db379522d8af40ea1ec653b8506))

# [1.1.0-beta.4](https://github.com/touk/nk-windows/compare/v1.1.0-beta.3...v1.1.0-beta.4) (2021-08-31)


### Features

* better default footer button support for promise fail ([6ca213e](https://github.com/touk/nk-windows/commit/6ca213e0ee17caa4856ebd8ed02a3ae173006d6e))

# [1.1.0-beta.3](https://github.com/touk/nk-windows/compare/v1.1.0-beta.2...v1.1.0-beta.3) (2021-08-24)


### Bug Fixes

* header buttons names instead of classnames ([c4d2a02](https://github.com/touk/nk-windows/commit/c4d2a02df304070d6e31f4b1cb230635b9cb1742))

# [1.1.0-beta.2](https://github.com/touk/nk-windows/compare/v1.1.0-beta.1...v1.1.0-beta.2) (2021-08-24)


### Bug Fixes

* header button size ([7a60cc1](https://github.com/touk/nk-windows/commit/7a60cc14ee03bf963ceebb6d9956903af15258f6))


### Features

* expose header buttons styles setter ([84b7dc9](https://github.com/touk/nk-windows/commit/84b7dc904aa9dd942366961dfbc8781ec14a5585))

# [1.1.0-beta.1](https://github.com/touk/nk-windows/compare/v1.0.1-beta.1...v1.1.0-beta.1) (2021-08-23)


### Features

* prevent bigger than screen windows ([4c1c307](https://github.com/touk/nk-windows/commit/4c1c3073e031028fb8b426c5eaf2b4f73d08c17e))

## [1.0.1-beta.1](https://github.com/touk/nk-windows/compare/v1.0.0...v1.0.1-beta.1) (2021-08-19)


### Bug Fixes

* removed broken urlParam ([aa34eb8](https://github.com/touk/nk-windows/commit/aa34eb8853b669211693537e2437a2ca76a2a411))

# 1.0.0 (2021-08-18)


### Code Refactoring

* rearrange code, cleanup ([102778e](https://github.com/touk/nk-windows/commit/102778e56577cf44d7b558a97877a8df056ff38d))


### Features

* initial commit ([c6599c6](https://github.com/touk/nk-windows/commit/c6599c6e2b41fa54a9b924b9e93a2ed57875fae9))
* made public ([fb874bb](https://github.com/touk/nk-windows/commit/fb874bb5b77999be7f1aac9218fdec739192111a))
* window footer button component change possibility ([6298794](https://github.com/touk/nk-windows/commit/6298794b530c601d590cf66ab29f0d4995647c03))


### BREAKING CHANGES

* some renames
* removed LaddaButton

# [1.0.0-beta.4](https://github.com/touk/nk-windows/compare/v1.0.0-beta.3...v1.0.0-beta.4) (2021-08-18)


### Code Refactoring

* rearrange code, cleanup ([102778e](https://github.com/touk/nk-windows/commit/102778e56577cf44d7b558a97877a8df056ff38d))


### BREAKING CHANGES

* some renames

# [1.0.0-beta.3](https://github.com/touk/nk-windows/compare/v1.0.0-beta.2...v1.0.0-beta.3) (2021-08-18)


### Features

* window footer button component change possibility ([6298794](https://github.com/touk/nk-windows/commit/6298794b530c601d590cf66ab29f0d4995647c03))


### BREAKING CHANGES

* removed LaddaButton

# [1.0.0-beta.2](https://github.com/touk/nk-windows/compare/v1.0.0-beta.1...v1.0.0-beta.2) (2021-08-17)


### Features

* made public ([fb874bb](https://github.com/touk/nk-windows/commit/fb874bb5b77999be7f1aac9218fdec739192111a))

# 1.0.0-beta.1 (2021-08-17)


### Features

* initial commit ([c6599c6](https://github.com/touk/nk-windows/commit/c6599c6e2b41fa54a9b924b9e93a2ed57875fae9))
