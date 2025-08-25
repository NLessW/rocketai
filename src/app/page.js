import Image from 'next/image';
import Dialogue from './components/Dialogue';
import FortuneTable from './components/FortuneTable';

export default function Home() {
    return (
        <main className="max-w-md mx-auto bg-white">
            {/* 커버 */}
            <Image
                src="/images/cover.png"
                alt="cover"
                width={448}
                height={800}
                className="w-full h-auto"
            />

            {/* 첫 번째 말풍선 */}
            <Dialogue
                text="이제 본격적으로 OO님의 사주팔자를 분석해볼 차례네요."
                image="/images/dialogue1.png"
            />

            {/* 붓 쓰는 장면 */}
            <Image
                src="/images/writing.png"
                alt="붓"
                width={300}
                height={200}
                className="mx-auto my-4"
            />

            {/* 두 번째 말풍선 */}
            <Dialogue
                text="제가 OO님의 사주를 보기 쉽게 표로 정리했어요."
                image="/images/dialogue2.png"
            />

            {/* 여자 공부하는 장면 */}
            <div className="bg-[#f3f2f0] rounded">
                <Image
                    src="/images/girl.png"
                    alt="공부하는 여자"
                    width={448}
                    height={400}
                    className="w-full h-auto my-4"
                />
            </div>

            {/* 사주 표 */}
            <FortuneTable />
        </main>
    );
}
