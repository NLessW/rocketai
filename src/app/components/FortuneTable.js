export default function FortuneTable() {
    return (
        <div className="border-2 border-gray-800 bg-[#fdfcf9] text-center max-w-md mx-auto text-black p-4">
            {/* 제목 */}
            <h2 className="text-lg font-bold mb-1">김로켓님의 사주</h2>
            <p className="mb-4 text-sm">1980년 8월27일 08:10</p>

            <table className="w-full border-collapse text-[11px] leading-tight">
                <thead>
                    <tr>
                        <th className="border p-1"></th>
                        <th className="border p-1 font-bold">時</th>
                        <th className="border p-1 font-bold">日</th>
                        <th className="border p-1 font-bold">月</th>
                        <th className="border p-1 font-bold">年</th>
                    </tr>
                </thead>
                <tbody>
                    {/* 십성 */}
                    <tr>
                        <td className="border p-1">
                            十星
                            <br />
                            (십성)
                        </td>
                        <td className="border p-1">
                            傷官
                            <br />
                            (상관)
                        </td>
                        <td className="border p-1">
                            比肩
                            <br />
                            (비견)
                        </td>
                        <td className="border p-1">
                            傷官
                            <br />
                            (상관)
                        </td>
                        <td className="border p-1">
                            傷官
                            <br />
                            (상관)
                        </td>
                    </tr>

                    {/* 천간 */}
                    <tr>
                        <td className="border p-1">
                            天干
                            <br />
                            (천간)
                        </td>
                        <td className="border p-1 bg-black text-white rounded-md">
                            壬<br />
                            <span className="text-[10px]">양수</span>
                        </td>
                        <td className="border p-1 bg-red-600 text-white rounded-md">
                            丁<br />
                            <span className="text-[10px]">음화</span>
                        </td>
                        <td className="border p-1 bg-black text-white rounded-md">
                            癸<br />
                            <span className="text-[10px]">음수</span>
                        </td>
                        <td className="border p-1 bg-black text-white rounded-md">
                            癸<br />
                            <span className="text-[10px]">음수</span>
                        </td>
                    </tr>

                    {/* 지지 */}
                    <tr>
                        <td className="border p-1">
                            地支
                            <br />
                            (지지)
                        </td>
                        <td className="border p-1 bg-teal-700 text-white rounded-md">
                            寅<br />
                            <span className="text-[10px]">양목</span>
                        </td>
                        <td className="border p-1 bg-red-700 text-white rounded-md">
                            巳<br />
                            <span className="text-[10px]">음화</span>
                        </td>
                        <td className="border p-1 bg-black text-white rounded-md">
                            亥<br />
                            <span className="text-[10px]">음수</span>
                        </td>
                        <td className="border p-1">
                            酉<br />
                            <span className="text-[10px]">음금</span>
                        </td>
                    </tr>

                    {/* 십성 */}
                    <tr>
                        <td className="border p-1">
                            十星
                            <br />
                            (십성)
                        </td>
                        <td className="border p-1">
                            比肩
                            <br />
                            (비견)
                        </td>
                        <td className="border p-1">
                            劫財
                            <br />
                            (겁재)
                        </td>
                        <td className="border p-1">
                            食神
                            <br />
                            (식신)
                        </td>
                        <td className="border p-1">
                            偏財
                            <br />
                            (편재)
                        </td>
                    </tr>

                    {/* 십이운성 */}
                    <tr>
                        <td className="border p-1">
                            十二運星
                            <br />
                            (십이운성)
                        </td>
                        <td className="border p-1">
                            死<br />
                            (사)
                        </td>
                        <td className="border p-1">
                            帝旺
                            <br />
                            (제왕)
                        </td>
                        <td className="border p-1">
                            胎<br />
                            (태)
                        </td>
                        <td className="border p-1">
                            長生
                            <br />
                            (장생)
                        </td>
                    </tr>

                    {/* 십이신살 */}
                    <tr>
                        <td className="border p-1">
                            十二神殺
                            <br />
                            (십이신살)
                        </td>
                        <td className="border p-1">
                            劫殺
                            <br />
                            (겁살)
                        </td>
                        <td className="border p-1">
                            地殺
                            <br />
                            (지살)
                        </td>
                        <td className="border p-1">
                            驛馬殺
                            <br />
                            (역마살)
                        </td>
                        <td className="border p-1">
                            將星殺
                            <br />
                            (장성살)
                        </td>
                    </tr>

                    {/* 귀인 */}
                    <tr>
                        <td className="border p-1">
                            貴人
                            <br />
                            (귀인)
                        </td>
                        <td className="border p-1">(없음)</td>
                        <td className="border p-1">(없음)</td>
                        <td className="border p-1">
                            天乙
                            <br />
                            (천을귀인)
                        </td>
                        <td className="border p-1">
                            天乙
                            <br />
                            (천을귀인)
                            <br />
                            太極
                            <br />
                            (태극귀인)
                            <br />
                            文昌
                            <br />
                            (문창귀인)
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
