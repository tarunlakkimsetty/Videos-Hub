import {useState} from 'react'
import ReactPlayer from 'react-player'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {BiListPlus} from 'react-icons/bi'

import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

import {
  VideoPlayer,
  PlayVideoTitle,
  PlayVideoStatus,
  PlayVideoStatusContainer,
  PlayVideoDot,
  PlaySocialButtonsContainer,
  SocialButton,
  ButtonText,
  HrLine,
  ChannelImage,
  ChannelContainer,
  ChannelInfo,
  ChannelName,
  ChannelSubscribers,
  ChannelDescription,
  BtnContainer,
} from './styledComponents'

const PlayVideoView = props => {
  const {
    videoDetails,
    isLiked,
    isDisLiked,
    clickLiked,
    clickDisLiked,
    analysisData,
  } = props

  const [activeType, setActiveType] = useState('SUMMARY')
  const [selectedLanguage, setSelectedLanguage] = useState('en')

  return (
    <ThemeAndVideoContext.Consumer>
      {value => {
        const {isDarkTheme, addVideo, savedVideos} = value
        const textColor = isDarkTheme ? '#64748b' : '#231f20'

        const isSaved =
          savedVideos.findIndex(v => v.id === videoDetails.id) !== -1

        return (
          <VideoPlayer>
            <ReactPlayer url={videoDetails.videoUrl} controls width="100%" />

            {/* ANALYSIS CONTROLS */}
            <div style={{marginTop: '15px'}}>
              <button type="button" onClick={() => setActiveType('KEYWORDS')}>
                Keywords
              </button>
              <button type="button" onClick={() => setActiveType('SUMMARY')}>
                Summary
              </button>
              <button type="button" onClick={() => setActiveType('FLOW')}>
                Flow
              </button>

              <select
                value={selectedLanguage}
                onChange={e => setSelectedLanguage(e.target.value)}
              >
                <option value="en">English</option>
                <option value="te">Telugu</option>
                <option value="hi">Hindi</option>
              </select>
            </div>

            {/* ANALYSIS OUTPUT */}
            {analysisData && (
              <div style={{marginTop: '20px'}}>
                {activeType === 'SUMMARY' && (
                  <>
                    <h4>Summary ({selectedLanguage})</h4>
                    <p>{analysisData.summary}</p>
                  </>
                )}

                {activeType === 'KEYWORDS' && (
                  <>
                    <h4>Detected Language</h4>
                    <p>{analysisData.language}</p>
                  </>
                )}

                {activeType === 'FLOW' && (
                  <>
                    <h4>Flow</h4>
                    {analysisData.segments.map(seg => (
                      <p key={`${seg.start}-${seg.end}`}>
                        ⏱ {seg.start}s – {seg.end}s : {seg.text}
                      </p>
                    ))}
                  </>
                )}
              </div>
            )}

            {/* EXISTING VIDEO UI */}
            <PlayVideoTitle color={textColor}>
              {videoDetails.title}
            </PlayVideoTitle>

            <PlayVideoStatusContainer>
              <PlayVideoStatus color={textColor}>
                {videoDetails.viewCount} views
                <PlayVideoDot> • </PlayVideoDot>
                {videoDetails.publishedAt}
              </PlayVideoStatus>

              <PlaySocialButtonsContainer>
                <BtnContainer>
                  <SocialButton
                    type="button"
                    color={isLiked ? '#2563eb' : '#64748b'}
                    onClick={clickLiked}
                  >
                    <AiOutlineLike size={25} />
                    <ButtonText>Like</ButtonText>
                  </SocialButton>
                </BtnContainer>

                <BtnContainer>
                  <SocialButton
                    type="button"
                    color={isDisLiked ? '#2563eb' : '#64748b'}
                    onClick={clickDisLiked}
                  >
                    <AiOutlineDislike size={25} />
                    <ButtonText>Dislike</ButtonText>
                  </SocialButton>
                </BtnContainer>

                <BtnContainer>
                  <SocialButton
                    type="button"
                    color={isSaved ? '#2563eb' : textColor}
                    onClick={() => addVideo(videoDetails)}
                  >
                    <BiListPlus size={25} />
                    <ButtonText>{isSaved ? 'Saved' : 'Save'}</ButtonText>
                  </SocialButton>
                </BtnContainer>
              </PlaySocialButtonsContainer>
            </PlayVideoStatusContainer>

            <HrLine />

            <ChannelContainer>
              <ChannelImage
                src={videoDetails.profileImageUrl}
                alt="channel logo"
              />
              <ChannelInfo>
                <ChannelName color={textColor}>{videoDetails.name}</ChannelName>
                <ChannelSubscribers color={textColor}>
                  {videoDetails.subscriberCount} Subscribers
                </ChannelSubscribers>
                <ChannelDescription color={textColor}>
                  {videoDetails.description}
                </ChannelDescription>
              </ChannelInfo>
            </ChannelContainer>
          </VideoPlayer>
        )
      }}
    </ThemeAndVideoContext.Consumer>
  )
}

export default PlayVideoView
